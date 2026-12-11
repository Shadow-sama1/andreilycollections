import type { APIRoute } from "astro";

interface EnquiryPayload {
  name?: unknown;
  contact?: unknown;
  message?: unknown;
  website?: unknown;
}

const jsonResponse = (body: { message: string }, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8" },
  });

export const POST: APIRoute = async ({ request }) => {
  if (!request.headers.get("content-type")?.includes("application/json")) {
    return jsonResponse({ message: "Please send the enquiry as JSON." }, 415);
  }

  const contentLength = Number(request.headers.get("content-length") ?? 0);
  if (contentLength > 8192) {
    return jsonResponse({ message: "Your enquiry is too large to send." }, 413);
  }

  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse({ message: "Please check your enquiry and try again." }, 400);
  }
  if (new TextEncoder().encode(rawBody).byteLength > 8192) {
    return jsonResponse({ message: "Your enquiry is too large to send." }, 413);
  }

  let payload: EnquiryPayload;
  try {
    payload = JSON.parse(rawBody) as EnquiryPayload;
  } catch {
    return jsonResponse({ message: "Please check your enquiry and try again." }, 400);
  }

  if (!payload || typeof payload !== "object" || Array.isArray(payload)) {
    return jsonResponse({ message: "Please check your enquiry and try again." }, 400);
  }

  if (typeof payload.website === "string" && payload.website.trim()) {
    return jsonResponse({ message: "Thank you. Your note is on its way." });
  }

  const name = typeof payload.name === "string" ? payload.name.trim() : "";
  const contact = typeof payload.contact === "string" ? payload.contact.trim() : "";
  const message = typeof payload.message === "string" ? payload.message.trim() : "";
  const isPhone = /^\+?[\d\s().-]{7,24}$/.test(contact) && (contact.match(/\d/g)?.length ?? 0) >= 7;
  const validContact = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) || isPhone;

  if (name.length < 2 || name.length > 80) {
    return jsonResponse({ message: "Please enter a name between 2 and 80 characters." }, 400);
  }
  if (!validContact || contact.length > 120) {
    return jsonResponse({ message: "Please enter a valid phone number or email address." }, 400);
  }
  if (message.length < 5 || message.length > 1000) {
    return jsonResponse({ message: "Please keep your message between 5 and 1,000 characters." }, 400);
  }

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL || import.meta.env.ENQUIRY_WEBHOOK_URL;
  if (!webhookUrl) {
    return jsonResponse(
      { message: "Enquiries are not available just yet. Please message us on WhatsApp instead." },
      503,
    );
  }

  let destination: URL;
  try {
    destination = new URL(webhookUrl);
  } catch {
    console.error("ENQUIRY_WEBHOOK_URL must be a valid URL.");
    return jsonResponse({ message: "We couldn’t send your enquiry. Please try WhatsApp instead." }, 500);
  }

  if (destination.protocol !== "https:" && destination.hostname !== "localhost") {
    console.error("ENQUIRY_WEBHOOK_URL must use HTTPS.");
    return jsonResponse({ message: "We couldn’t send your enquiry. Please try WhatsApp instead." }, 500);
  }

  try {
    const response = await fetch(destination, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, contact, message }),
      signal: AbortSignal.timeout(5000),
    });

    if (!response.ok) {
      console.error(`Enquiry webhook returned HTTP ${response.status}.`);
      return jsonResponse(
        { message: "We couldn’t send your enquiry. Please try WhatsApp instead." },
        502,
      );
    }
  } catch (error) {
    console.error("Enquiry webhook request failed.", error);
    return jsonResponse({ message: "We couldn’t send your enquiry. Please try WhatsApp instead." }, 502);
  }

  return jsonResponse({ message: "Thank you. Your note is on its way." });
};
