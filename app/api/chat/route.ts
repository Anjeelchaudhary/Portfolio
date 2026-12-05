const MAX_BODY_LENGTH = 8_000;
const MAX_MESSAGES = 8;
const MAX_MESSAGE_LENGTH = 800;
const MAINTENANCE_MESSAGE =
  "This section is under maintenance under Anjeel and will activate this feature soon.";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

export async function POST(request: Request) {
  const bodyText = await request.text();
  if (bodyText.length > MAX_BODY_LENGTH) {
    return Response.json({ error: "That conversation is too long." }, { status: 413 });
  }

  let body: unknown;
  try {
    body = JSON.parse(bodyText);
  } catch {
    return Response.json({ error: "Send a valid chat message." }, { status: 400 });
  }

  if (!isRecord(body) || !Array.isArray(body.messages) || body.messages.length === 0) {
    return Response.json({ error: "Send a valid chat message." }, { status: 400 });
  }

  if (body.messages.length > MAX_MESSAGES) {
    return Response.json({ error: "Please start a new conversation." }, { status: 400 });
  }

  const messages: ChatMessage[] = [];
  for (const message of body.messages) {
    if (
      !isRecord(message) ||
      (message.role !== "user" && message.role !== "assistant") ||
      typeof message.content !== "string" ||
      message.content.trim().length === 0 ||
      message.content.length > MAX_MESSAGE_LENGTH
    ) {
      return Response.json({ error: "One of those messages is invalid." }, { status: 400 });
    }

    messages.push({ role: message.role, content: message.content.trim() });
  }

  if (messages[messages.length - 1]?.role !== "user") {
    return Response.json({ error: "Send a question to continue." }, { status: 400 });
  }
  return Response.json({ answer: MAINTENANCE_MESSAGE });
}
