import assert from "node:assert/strict";
import { test } from "node:test";
import { parseInquiry } from "../src/lib/contact";

const valid = {name: "Ada", email: "ada@example.com", topic: "Bag tag", message: "A blue bag tag with gold beads."};
test("accepts a bag tag inquiry and trims fields", () => {
  assert.deepEqual(parseInquiry({...valid, name: " Ada "}), valid);
});
test("rejects invalid email, topic, blank details, and spam field", () => {
  for (const input of [{email: "invalid"}, {email: "x@example.com\nBcc:fake@example.com"}, {topic: "Other"}, {message: "      "}, {website: "spam"}, {message: "x".repeat(1501)}]) {
    assert.equal(parseInquiry({...valid, ...input}), null);
  }
});
test("ignores recipient or sender supplied by the browser", () => {
  assert.deepEqual(parseInquiry({...valid, to: "other@example.com", from: "other@example.com"}), valid);
});

test("form sends plain text to the fixed inbox with the visitor as reply-to", async (t) => {
  const { POST } = await import("../src/app/api/inquiry/route");
  const previousKey = process.env.RESEND_API_KEY;
  const previousFrom = process.env.BEADIVINE_MAIL_FROM;
  process.env.RESEND_API_KEY = "test-key-not-a-secret";
  process.env.BEADIVINE_MAIL_FROM = "Beadivine <orders@example.com>";
  t.after(() => {
    if (previousKey === undefined) delete process.env.RESEND_API_KEY;
    else process.env.RESEND_API_KEY = previousKey;
    if (previousFrom === undefined) delete process.env.BEADIVINE_MAIL_FROM;
    else process.env.BEADIVINE_MAIL_FROM = previousFrom;
  });
  let reject = false;
  let sentBody: Record<string, unknown> | undefined;
  const send = t.mock.method(globalThis, "fetch", async (_url: Parameters<typeof fetch>[0], options?: RequestInit) => {
    sentBody = JSON.parse(String(options?.body));
    return reject ? new Response(null, {status: 403}) : Response.json({id: "mock-email-id"});
  });
  const request = (body: unknown, origin = "https://beadivine.vercel.app") =>
    new Request("https://beadivine.vercel.app/api/inquiry/", {
      method: "POST", headers: {origin, "content-type": "application/json"}, body: JSON.stringify(body),
    });
  assert.equal((await POST(request(valid, "https://wrong.example"))).status, 403);
  assert.equal((await POST(request({...valid, website: "spam"}))).status, 400);
  assert.equal(send.mock.calls.length, 0);
  assert.deepEqual(await (await POST(request({...valid, to: ["wrong@example.com"]}))).json(), {sent:true});
  assert.deepEqual(sentBody?.to, ["divinejames798@gmail.com"]);
  assert.equal(sentBody?.reply_to, valid.email);
  assert.match(String(sentBody?.text), /A blue bag tag/);
  reject = true;
  assert.equal((await POST(request(valid))).status, 502);
  delete process.env.RESEND_API_KEY;
  assert.equal((await POST(request(valid))).status, 503);
  assert.equal(send.mock.calls.length, 2);
});
