import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { sendEmail } from "~/lib/email";
import { PAST_DATE_MESSAGE, isBookableDate } from "~/lib/site";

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
    .refine((v) => isBookableDate(v), PAST_DATE_MESSAGE),
  eventLocation: z.string().min(1, "Event location is required"),
  numberOfParticipants: optionalCount,
  numberOfHoles: z.string().min(1, "Number of holes is required"),
  numberOfDays: optionalCount,
  additionalRequirements: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, "You must accept the terms and conditions"),
  // Simple honeypot field
  _honeypot: z.string().optional(),
});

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
        error instanceof z.ZodError ? error.errors : error
      );
      const pastDate =
        error instanceof z.ZodError &&
        error.errors.some((issue) => issue.message === PAST_DATE_MESSAGE);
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

    // Remove honeypot and acceptTerms before sending email
    const { _honeypot, acceptTerms, ...emailData } = validatedData;

    await sendEmail(emailData);

    return NextResponse.json(
      { message: "Booking request sent successfully" },
      { status: 200 }
    );
  } catch (error) {
    console.error("Unexpected error in booking request:", error);
    return NextResponse.json({ error: SEND_FAILED }, { status: 500 });
  }
}
