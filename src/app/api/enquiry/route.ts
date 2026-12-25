import { Resend } from "resend";

import { buildEnquiryEmail } from "@/lib/enquiry-email";
import {
  enquirySchema,
  HONEYPOT_FIELD,
  toFieldErrors,
  type EnquiryResponse,
} from "@/lib/enquiry-schema";
import { checkRateLimit } from "@/lib/rate-limit";

const MAX_BODY_LENGTH = 10_000;
const SEND_FAILED =
  "Your enquiry wasn't sent because of a problem on our side. Your details are still here, so please try again in a few minutes.";

const reply = (body: EnquiryResponse, status: number, headers?: HeadersInit) =>
  Response.json(body, { status, headers });

function clientIp(request: Request): string {
  // Vercel sets this header itself, so visitors can't spoof it there.
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0].trim() || "unknown";
}

async function readJsonObject(
  request: Request,
): Promise<Record<string, unknown> | null> {
  if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY_LENGTH) {
    return null;
  }
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_LENGTH) return null;
    const body: unknown = JSON.parse(text);
    return body !== null && typeof body === "object" && !Array.isArray(body)
      ? (body as Record<string, unknown>)
      : null;
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  const limit = checkRateLimit(clientIp(request));
  if (!limit.allowed) {
    const minutes = Math.ceil(limit.retryAfterSeconds / 60);
    return reply(
      {
        ok: false,
        message: `Too many enquiries from this connection. Try again in ${minutes} ${minutes === 1 ? "minute" : "minutes"}.`,
      },
      429,
      { "Retry-After": String(limit.retryAfterSeconds) },
    );
  }

  const body = await readJsonObject(request);
  // Bots get the same plain rejection as a malformed request, never a fake success.
  if (!body || body[HONEYPOT_FIELD]) {
    return reply(
      { ok: false, message: "This enquiry couldn't be read. Reload the page and try again." },
      400,
    );
  }

  const result = enquirySchema.safeParse(body);
  if (!result.success) {
    return reply(
      {
        ok: false,
        message: "Check the highlighted fields and try again.",
        errors: toFieldErrors(result.error),
      },
      400,
    );
  }

  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.ENQUIRY_TO_EMAIL;
  const from = process.env.ENQUIRY_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error(
      "Enquiry not sent: set RESEND_API_KEY, ENQUIRY_TO_EMAIL and ENQUIRY_FROM_EMAIL.",
    );
    return reply({ ok: false, message: SEND_FAILED }, 503);
  }

  try {
    const { data, error } = await new Resend(apiKey).emails.send({
      from,
      to,
      replyTo: result.data.email,
      ...buildEnquiryEmail(result.data),
    });
    // Only an email ID from Resend means the message was accepted for sending.
    if (error || !data?.id) {
      console.error("Resend rejected the enquiry email:", error?.name, error?.message);
      return reply({ ok: false, message: SEND_FAILED }, 502);
    }
    return reply({ ok: true }, 200);
  } catch (error) {
    console.error("Could not reach Resend:", error);
    return reply({ ok: false, message: SEND_FAILED }, 502);
  }
}
