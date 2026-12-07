import { NextResponse } from "next/server";
import {
  isSanityWriteConfigured,
  writeClient,
} from "@/sanity/lib/writeClient";

export const runtime = "nodejs";

const SUBJECTS = new Set([
  "general",
  "tariff-error",
  "business",
  "privacy",
]);

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type ContactBody = {
  name?: unknown;
  email?: unknown;
  subject?: unknown;
  message?: unknown;
  website?: unknown; // honeypot
};

function badRequest(error: string, status = 400) {
  return NextResponse.json({ ok: false, error }, { status });
}

export async function POST(request: Request) {
  if (!isSanityWriteConfigured()) {
    return badRequest(
      "Contact form is temporarily unavailable. Please email ucascalculatorucas@gmail.com.",
      503
    );
  }

  let body: ContactBody;
  try {
    body = (await request.json()) as ContactBody;
  } catch {
    return badRequest("Invalid request body.");
  }

  // Honeypot — bots fill this; humans never see it.
  if (typeof body.website === "string" && body.website.trim() !== "") {
    return NextResponse.json({ ok: true });
  }

  const name = typeof body.name === "string" ? body.name.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const subject = typeof body.subject === "string" ? body.subject.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  if (!name || name.length > 100) {
    return badRequest("Please enter a valid name (max 100 characters).");
  }
  if (!email || !EMAIL_RE.test(email) || email.length > 200) {
    return badRequest("Please enter a valid email address.");
  }
  if (!SUBJECTS.has(subject)) {
    return badRequest("Please select a valid subject.");
  }
  if (!message || message.length < 10 || message.length > 5000) {
    return badRequest("Please enter a message between 10 and 5000 characters.");
  }

  try {
    const doc = await writeClient.create({
      _type: "contactEnquiry",
      name,
      email,
      subject,
      message,
      status: "new",
      submittedAt: new Date().toISOString(),
      source: "contact-us",
    });

    return NextResponse.json({ ok: true, id: doc._id });
  } catch (error) {
    console.error("Failed to save contact enquiry to Sanity:", error);
    return badRequest(
      "We could not save your message. Please try again or email ucascalculatorucas@gmail.com.",
      500
    );
  }
}
