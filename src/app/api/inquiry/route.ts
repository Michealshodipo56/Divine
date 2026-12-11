import { parseInquiry } from "@/lib/contact";
import { siteConfig } from "@/lib/content";

const response = (status: number, error: string) => Response.json({ error }, { status });

export async function POST(request: Request) {
  const origin = request.headers.get("origin");
  const ownOrigin = new URL(request.url).origin;
  if (!origin || (origin !== ownOrigin && origin !== siteConfig.url)) {
    return response(403, "Please submit requests from the Beadivine website.");
  }
  if (!request.headers.get("content-type")?.toLowerCase().startsWith("application/json")) {
    return response(415, "Please use the Beadivine request form.");
  }
  const reader = request.body?.getReader();
  if (!reader) return response(400, "Your request was empty.");
  let body = "";
  let bytes = 0;
  const decoder = new TextDecoder();
  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > 12000) {
        await reader.cancel();
        return response(413, "Your request is too long.");
      }
      body += decoder.decode(value, { stream: true });
    }
    body += decoder.decode();
  } catch {
    return response(400, "Your request could not be read.");
  }
  let inquiry;
  try { inquiry = parseInquiry(JSON.parse(body)); } catch { inquiry = null; }
  if (!inquiry) return response(400, "Check your email address, piece type and request details.");
  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.BEADIVINE_MAIL_FROM;
  if (!apiKey || !from) return response(503, "Email delivery isn’t available right now. You can still reach us on WhatsApp.");
  try {
    const sent = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [siteConfig.email],
        reply_to: inquiry.email,
        subject: `Beadivine request: ${inquiry.topic}`,
        text: `Piece: ${inquiry.topic}\nName: ${inquiry.name || "Not provided"}\nReply to: ${inquiry.email}\n\n${inquiry.message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!sent.ok) {
      console.warn("Beadivine inquiry email rejected", sent.status);
      return response(502, "We couldn’t send your request. Your details are still here; try again or contact us on WhatsApp.");
    }
    const result = await sent.json();
    if (typeof result.id !== "string" || !result.id) throw new Error("Missing email ID");
    return Response.json({ sent: true });
  } catch {
    return response(502, "We couldn’t confirm your request was sent. Your details are still here; please try again or contact us on WhatsApp.");
  }
}
