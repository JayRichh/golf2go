import { ArrowRight, Home, Phone, Search } from "lucide-react";

import Link from "next/link";

import { Container } from "~/components/ui/Container";
import { Text } from "~/components/ui/Text";
import { PHONE, PHONE_HREF } from "~/lib/site";

export default function NotFound() {
  return (
    <Container
      size="sm"
      className="flex min-h-[50vh] flex-col items-center justify-center py-16 text-center"
    >
      <Search className="h-8 w-8 text-primary" aria-hidden="true" />
      <Text variant="h2" className="mt-6 font-semibold">
        Page Not Found
      </Text>
      <Text variant="base" className="mt-2 text-foreground-secondary">
        Sorry, we couldn&apos;t find the page you&apos;re looking for. To book mini golf hire, ask
        for a quote or call{" "}
        <a href={PHONE_HREF} className="font-semibold text-primary underline hover:no-underline">
          {PHONE}
        </a>
        .
      </Text>
      <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row">
        <Link href="/book" className="btn-primary inline-flex items-center gap-2 px-6 py-3">
          Get a Hire Quote
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
        <a href={PHONE_HREF} className="btn-outline inline-flex items-center gap-2 px-6 py-3">
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call {PHONE}
        </a>
        <Link href="/" className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline hover:no-underline">
          <Home className="h-5 w-5" aria-hidden="true" />
          Return Home
        </Link>
      </div>
    </Container>
  );
}
