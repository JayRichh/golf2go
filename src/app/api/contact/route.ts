import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "~/lib/email";
import { formTokenProblem, issueFormToken } from "~/lib/form-token";
import { PAST_DATE_MESSAGE, isPastDate } from "~/lib/site";

// Client errors are shown above "Please try again or call 021 849931".
const SEND_FAILED = "We couldn't send your booking request.";

const optionalCount = z
  .string()
  .optional()
  .refine((v) => !v || Number(v) >= 1, "Must be 1 or more");

const simpleFormSchema = z.object({
  contactPerson: z.string().min(2, "Contact person name is required"),
  mobilePhone: z.string().min(8, "Mobile phone is required"),
  email: z.string().email("Invalid email address"),
  companyName: z.string().optional(),
  eventDate: z
    .string()
    .min(1, "Event date is required")
    .regex(/^\d{4}-\d{2}-\d{2}$/, "Event date must be YYYY-MM-DD")
    .refine((v) => !isPastDate(v), PAST_DATE_MESSAGE),
  eventLocation: z.string().min(1, "Event location is required"),
  numberOfParticipants: optionalCount,
  numberOfHoles: z.string().min(1, "Number of holes is required"),
  numberOfDays: optionalCount,
  additionalRequirements: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, "You must accept the terms and conditions"),
  // Simple honeypot field
  _honeypot: z.string().optional(),
  formToken: z.string().max(200).optional(),
  // First-touch details the browser recorded; shown to the owner as "where this came from".
  foundVia: z.string().max(200).optional(),
  campaign: z.string().max(200).optional(),
  firstPage: z.string().max(200).optional(),
});

// The booking page fetches this when it loads. Never cached: each visitor needs a fresh timestamp.
export const dynamic = "force-dynamic";
export function GET() {
  const secret = process.env.NEXT_SMTP_KEY;
  if (!secret) return NextResponse.json({ error: SEND_FAILED }, { status: 500 });
  return NextResponse.json(
    { formToken: issueFormToken(secret) },
    { headers: { "Cache-Control": "no-store" } }
  );
}

const header = (request: NextRequest, name: string) => {
  const value = request.headers.get(name);
  try {
    return value ? decodeURIComponent(value) : "";
  } catch {
    return value ?? "";
  }
};

export async function POST(request: NextRequest) {
  try {
    if (!process.env.NEXT_SMTP_KEY) {
      console.error("Missing SMTP key environment variable");
      return NextResponse.json({ error: SEND_FAILED }, { status: 500 });
    }

    const body = await request.json();

    let validatedData;
    try {
      validatedData = simpleFormSchema.parse(body);
    } catch (error) {
      console.error(
        "Form validation failed:",
        error instanceof z.ZodError ? error.issues : error
      );
      const pastDate =
        error instanceof z.ZodError &&
        // Only when the past date is the sole problem; any other error gets the general message.
        error.issues.every((issue) => issue.message === PAST_DATE_MESSAGE);
      return NextResponse.json(
        { error: pastDate ? PAST_DATE_MESSAGE : "Some details look wrong. Please check the form." },
        { status: 400 }
      );
    }

    // Simple honeypot check - if filled, it's a bot
    if (validatedData._honeypot && validatedData._honeypot.trim() !== '') {
      console.warn("Bot detected via honeypot");
      return NextResponse.json({ error: "Security check failed." }, { status: 400 });
    }

    const tokenProblem = formTokenProblem(validatedData.formToken, process.env.NEXT_SMTP_KEY);
    if (tokenProblem) {
      // One line per refusal, no personal data: count "booking_reject reason=" in the logs.
      console.warn(`booking_reject reason=${tokenProblem}`);
      return NextResponse.json(
        { error: "Security check failed. Please press Send again.", retry: true },
        { status: 400 }
      );
    }

    // Remove the bot-check fields and acceptTerms before sending email
    const { _honeypot, acceptTerms, formToken, ...emailData } = validatedData;

    const approxLocation = [
      header(request, "x-vercel-ip-city"),
      header(request, "x-vercel-ip-country-region"),
      header(request, "x-vercel-ip-country"),
    ]
      .filter(Boolean)
      .join(", ");

    await sendEmail({ ...emailData, approxLocation });
    console.warn(`booking_sent via=${emailData.foundVia ? "known" : "unknown"} country=${header(request, "x-vercel-ip-country") || "none"}`);

    return NextResponse.json(
      { message: "Booking request sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Unexpected error in booking request:", error);
    return NextResponse.json({ error: SEND_FAILED }, { status: 500 });
  }
}
