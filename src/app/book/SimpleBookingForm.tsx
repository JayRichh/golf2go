"use client";

import { zodResolver } from "@hookform/resolvers/zod";
import { track } from "@vercel/analytics";
import * as z from "zod";
import { useEffect, useMemo, useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { FormCheckbox } from "~/components/ui/FormCheckbox";
import { FormField } from "~/components/ui/FormField";
import { Text } from "~/components/ui/Text";
import { calculatePrice } from "~/lib/prices";
import { PAST_DATE_MESSAGE, PHONE, PHONE_HREF } from "~/lib/site";

/** Today as YYYY-MM-DD in the visitor's own time zone (toISOString would give the UTC date). */
const localToday = () => new Date().toLocaleDateString("en-CA");

const optionalCount = z
  .string()
  .optional()
  .refine((v) => !v || Number(v) >= 1, "Enter 1 or more, or leave blank");

// Simplified validation schema - NO reCAPTCHA
const validationSchema = z.object({
  contactPerson: z.string().min(2, "Contact person is required"),
  mobilePhone: z.string().regex(/^[0-9+\s()-]{8,}$/, "Please enter a valid phone number"),
  email: z.string().email("Please enter a valid email address"),
  companyName: z.string().optional(),
  eventDate: z
    .string()
    .min(1, "Event date is required")
    .refine((v) => v >= localToday(), PAST_DATE_MESSAGE),
  eventLocation: z.string().min(1, "Event location is required"),
  numberOfParticipants: optionalCount,
  numberOfHoles: z.string().min(1, "Number of holes is required"),
  numberOfDays: optionalCount,
  additionalRequirements: z.string().optional(),
  acceptTerms: z.boolean().refine(val => val === true, "You must accept the terms and conditions"),
  // Hidden honeypot field - bots will fill this
  _honeypot: z.string().optional(),
});

type SimpleFormData = z.infer<typeof validationSchema>;

export default function SimpleBookingForm() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  // Set after mount: /book is prerendered, so a render-time date would freeze at the build date.
  const [today, setToday] = useState<string>();
  useEffect(() => setToday(localToday()), []);

  // The bot check: a signed timestamp fetched when the page loads and sent back with the form.
  // The server refuses one younger than 3 seconds, so the form waits until it is old enough.
  const formToken = useRef<{ value: string; at: number }>();
  const loadFormToken = () =>
    fetch("/api/contact")
      .then((r) => r.json())
      .then((d) => {
        if (d.formToken) formToken.current = { value: d.formToken, at: Date.now() };
      })
      .catch(() => {});
  const readyFormToken = async () => {
    if (!formToken.current) await loadFormToken();
    const wait = formToken.current ? 3200 - (Date.now() - formToken.current.at) : 0;
    if (wait > 0) await new Promise((resolve) => setTimeout(resolve, wait));
    return formToken.current?.value;
  };
  useEffect(() => {
    loadFormToken();
  }, []);

  const { register, handleSubmit, formState: { errors }, watch, setValue } = useForm<SimpleFormData>({
    resolver: zodResolver(validationSchema),
    mode: "onChange",
    defaultValues: {
      acceptTerms: false,
      _honeypot: ""
    }
  });

  const statusRef = useRef<HTMLDivElement>(null);

  // On success the form is replaced by the status panel: bring it into view and focus it.
  useEffect(() => {
    if (success) {
      statusRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
      statusRef.current?.focus({ preventScroll: true });
    }
  }, [success]);

  const formData = watch();

  const days = Math.max(parseInt(formData.numberOfDays ?? "") || 1, 1);
  const price = useMemo(
    () => calculatePrice(parseInt(formData.numberOfHoles) || 1, days),
    [days, formData.numberOfHoles],
  );

  const onSubmit = async (data: SimpleFormData) => {
    setLoading(true);
    setError(null);

    try {
      // Simple bot detection - check honeypot
      if (data._honeypot && data._honeypot.trim() !== '') {
        throw new Error("Security check failed.");
      }

      // Remove honeypot from submission data
      const { _honeypot, ...submitData } = data;

      // Only the three origin details are copied, so stored data can never replace a form field.
      let origin = {};
      try {
        const { foundVia, campaign, firstPage } = JSON.parse(sessionStorage.getItem("g2g_origin") ?? "{}");
        origin = { foundVia, campaign, firstPage };
      } catch {
        // No origin details: the email says "Not known".
      }

      const send = async () => {
        const response = await fetch("/api/contact", {
          method: "POST",
          headers: {"Content-Type":"application/json"},
          body: JSON.stringify({ ...submitData, ...origin, formToken: await readyFormToken() }),
        });
        // A platform error page is HTML, not JSON: fall back to the generic message.
        return { response, result: await response.json().catch(() => ({})) };
      };

      let { response, result } = await send();
      // A refused token (page open for over a day, or loaded before an update): fetch a new one and resend once.
      if (!response.ok && result.retry) {
        formToken.current = undefined;
        ({ response, result } = await send());
      }
      if (!response.ok) {
        throw new Error(result.error || "We couldn't send your booking request.");
      }
      setSuccess(true);
      track("quote_submitted", { holes: data.numberOfHoles });
    } catch (err) {
      setError(err instanceof Error ? err.message : "We couldn't send your booking request.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-md bg-success/10 p-6 text-success focus:outline-none"
      >
        <Text variant="lg" className="font-semibold">Booking request sent successfully!</Text>
        <Text variant="base" className="mt-1">We'll get back to you soon with confirmation details.</Text>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-12"
      noValidate
    >
      {/* Honeypot field - hidden from users */}
      <input
        {...register("_honeypot")}
        type="text"
        tabIndex={-1}
        autoComplete="off"
        className="absolute -left-[9999px] h-px w-px overflow-hidden"
        aria-hidden="true"
      />

      {/* Contact Information Section */}
      <fieldset className="min-w-0 space-y-6">
        <legend className="text-2xl font-semibold">Contact Information</legend>
        <Text variant="sm" className="block text-foreground-secondary text-base">Your details for booking confirmation</Text>

        <div className="grid gap-6 lg:grid-cols-2">
          <FormField
            name="contactPerson"
            label="Contact Person"
            register={register}
            required
            error={errors.contactPerson?.message}
            placeholder="Full name"
            autoComplete="name"
          />
          <FormField
            name="mobilePhone"
            label="Mobile Phone"
            type="tel"
            register={register}
            required
            error={errors.mobilePhone?.message}
            placeholder="021 123 4567"
            autoComplete="tel"
          />
          <FormField
            name="email"
            label="Email Address"
            type="email"
            register={register}
            required
            error={errors.email?.message}
            placeholder="your@email.com"
            autoComplete="email"
          />
          <FormField
            name="companyName"
            label="Company Name"
            register={register}
            error={errors.companyName?.message}
            placeholder="Optional"
            autoComplete="organization"
          />
        </div>
      </fieldset>

      {/* Event Details Section */}
      <fieldset className="min-w-0 space-y-6">
        <legend className="text-2xl font-semibold">Event Details</legend>
        <Text variant="sm" className="block text-foreground-secondary text-base">Tell us about your event requirements</Text>

        <div className="grid gap-6 lg:grid-cols-2">
          <FormField
            name="eventDate"
            label="Event Date"
            type="date"
            register={register}
            required
            min={today}
            error={errors.eventDate?.message}
          />
          <FormField
            name="eventLocation"
            label="Event Location/Address"
            register={register}
            required
            error={errors.eventLocation?.message}
            placeholder="Full address where event will be held"
          />
          <FormField
            name="numberOfParticipants"
            label="Number of Participants"
            type="number"
            register={register}
            min={1}
            error={errors.numberOfParticipants?.message}
            placeholder="Optional, approx. number of people"
          />
          <FormField
            name="numberOfHoles"
            label="Number of Holes"
            type="select"
            register={register}
            required
            error={errors.numberOfHoles?.message}
            options={[
              { value: "1", label: "1 Hole" },
              { value: "2", label: "2 Holes" },
              { value: "3", label: "3 Holes" },
              { value: "4", label: "4 Holes" },
              { value: "5", label: "5 Holes" },
              { value: "6", label: "6 Holes" },
              { value: "9", label: "9 Holes" },
            ]}
          />
          <FormField
            name="numberOfDays"
            label="Number of Days"
            type="number"
            register={register}
            min={1}
            error={errors.numberOfDays?.message}
            placeholder="Optional, 1 if left blank"
          />
        </div>

        {/* Price Estimate */}
        {formData.numberOfHoles && (
          <div aria-live="polite">
            <p className="flex flex-wrap items-baseline gap-x-2">
              <span className="font-semibold">Estimated Price</span>
              <span className="text-xl font-bold text-primary">${price.toFixed(2)}</span>
              <span className="text-base text-foreground-secondary">NZD excl. GST</span>
              <span className="text-base text-foreground-secondary">
                ({formData.numberOfHoles} hole{parseInt(formData.numberOfHoles)>1?'s':''} for {days} day{days>1?'s':''})
              </span>
            </p>
            <ul className="mt-1 text-base text-foreground-secondary">
              <li>Delivery and setup costs quoted separately</li>
              <li>Final pricing confirmed upon booking</li>
            </ul>
          </div>
        )}

        <FormField
          name="additionalRequirements"
          label="Additional Requirements"
          type="textarea"
          register={register}
          error={errors.additionalRequirements?.message}
          placeholder="Any special requests, setup requirements, or additional information..."
          rows={4}
        />
      </fieldset>

      {/* Terms & Submit */}
      <div className="space-y-6">
        <FormCheckbox
          checked={formData.acceptTerms}
          onChange={(checked) => setValue("acceptTerms", checked, { shouldValidate: true })}
          label="I accept the terms and conditions"
          description={
            <span>
              I agree to Golf 2 Go NZ's{" "}
              <a href="/terms" className="text-primary underline hover:no-underline" target="_blank" rel="noopener noreferrer">
                terms and conditions
              </a>
            </span>
          }
          error={errors.acceptTerms?.message}
          required
        />

        {error && (
          <div role="alert" aria-live="assertive" className="rounded-md bg-error/10 p-4 text-error">
            <Text variant="base" className="font-semibold">Something went wrong</Text>
            <Text variant="sm" className="block text-base">
              {error} Please try again or call{" "}
              <a href={PHONE_HREF} className="font-semibold underline hover:no-underline">
                {PHONE}
              </a>
              .
            </Text>
          </div>
        )}

        <div>
          <button
            type="submit"
            disabled={loading}
            className="btn-primary inline-flex w-full items-center justify-center gap-2 px-6 py-3 text-base disabled:opacity-60 sm:w-auto sm:px-8 sm:py-4 sm:text-lg"
          >
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="h-5 w-5 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" aria-hidden="true">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/>
                  <path className="opacity-75" fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"/>
                </svg>
                <span>Processing...</span>
              </span>
            ) : (
              "Submit Booking Request"
            )}
          </button>
          <Text variant="sm" className="mt-3 block text-foreground-secondary text-base">
            By submitting this form, you'll receive a detailed quote within 24 hours.
          </Text>
        </div>
      </div>
    </form>
  );
}
