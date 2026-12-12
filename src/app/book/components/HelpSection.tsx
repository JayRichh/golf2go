import { Phone } from "lucide-react";

import { Text } from "~/components/ui/Text";
import { HOURS, PHONE, PHONE_HREF } from "~/lib/site";

export function HelpSection() {
  return (
    <div className="border-t border-border pt-8 xl:border-t-0 xl:pt-0">
      <h2 className="text-xl font-semibold">Need Help?</h2>
      <Text variant="sm" className="mt-2 block text-foreground-secondary text-base">
        Have questions about our services or the booking process? We&apos;re here to help!
      </Text>

      <a
        href={PHONE_HREF}
        className="mt-6 inline-flex min-h-11 items-center gap-3 text-primary hover:underline"
      >
        <Phone className="h-5 w-5" aria-hidden="true" />
        <span>
          <span className="block text-base font-medium text-foreground">Call Us</span>
          <span className="block text-2xl font-bold">{PHONE}</span>
        </span>
      </a>

      <Text variant="sm" className="mt-8 block font-medium text-foreground text-base">
        Operating Hours
      </Text>
      <Text variant="sm" className="mt-2 block font-medium text-base">
        {HOURS.label}
      </Text>

      <Text variant="xs" className="mt-4 block text-foreground-secondary text-base">
        We typically respond to inquiries within 24 hours during business hours
      </Text>
    </div>
  );
}
