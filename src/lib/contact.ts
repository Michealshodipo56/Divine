export const contactTopics = ["General inquiry", "Beaded bag", "Bag tag", "Necklace", "Men’s neck beads", "Waist beads", "Tie", "Bangle or bracelet", "Belt or bow", "Another custom piece", "A piece in the showroom"] as const;

export const replyEmailPattern = /^[^\s@<>\x00-\x1f\x7f]+@[^\s@<>\x00-\x1f\x7f]+\.[^\s@<>\x00-\x1f\x7f]+$/;

export function parseInquiry(input: unknown) {
  if (!input || typeof input !== "object" || Array.isArray(input)) return null;
  const fields = input as Record<string, unknown>;
  const get = (key: string) => typeof fields[key] === "string" ? fields[key].trim() : "";
  const name = get("name");
  const email = get("email");
  const topic = get("topic");
  const message = get("message");
  if (name.length > 100 || email.length > 254 || !replyEmailPattern.test(email) ||
      !contactTopics.some((item) => item === topic) || message.length < 5 || message.length > 1500 ||
      get("website")) return null;
  return { name, email, topic, message };
}
