import { ArrowRight, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { PhotoHero } from "~/components/PhotoHero";
import { Container } from "~/components/ui/Container";
import { Text } from "~/components/ui/Text";
import { locations } from "~/lib/locations";
import { FROM_PRICE } from "~/lib/prices";
import { EMAIL, HOURS, PHONE, PHONE_HREF, SITE_URL } from "~/lib/site";
import { metadata } from "./metadata";
import { generateContactFormSchema, generateContactSchema } from "./schema";

export { metadata };

const contactInfo = [
  {
    icon: Phone,
    title: "Call Us",
    details: PHONE,
    description: HOURS.label,
    href: PHONE_HREF,
    action: "Call Now",
  },
  {
    icon: Mail,
    title: "Email Us",
    details: EMAIL,
    description: "We respond within 24 hours",
    href: `mailto:${EMAIL}`,
    action: "Send Email",
  },
  {
    icon: Clock,
    title: "Hours",
    details: HOURS.label,
    description: "Phone or email any day",
    href: "/book",
    action: "Get a Quote",
  },
  {
    icon: MapPin,
    title: "Based In",
    details: "Palmerston North",
    description: "We travel to events across New Zealand",
    href: "#service-areas",
    action: "Areas We Cover",
  },
];

const linkClass = "text-primary underline hover:no-underline";

export default function ContactPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify([generateContactSchema(SITE_URL), generateContactFormSchema()]),
        }}
      />

      <div className="overflow-x-hidden">
        <PhotoHero
          image="/2-parties-and-events-golf2go-portable-miniature-golf.jpg"
          alt="Portable mini golf set up at a party"
        >
          <Text variant="h1" className="font-bold tracking-tight">
            Contact Golf 2 Go NZ
          </Text>
          <Text variant="xl" className="mx-auto mt-6 max-w-2xl">
            Portable mini golf and mini putt hire, delivered, set up and packed down. Call us on{" "}
            {PHONE} or ask for a free quote.
          </Text>
          <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/book" className="btn-primary inline-flex items-center gap-2 px-8 py-3">
              <Text variant="lg">Get a Hire Quote</Text>
              <ArrowRight className="h-5 w-5" aria-hidden="true" />
            </Link>
            <a href={PHONE_HREF} className="btn-outline-inverse inline-flex items-center gap-2 px-8 py-3">
              <Phone className="h-5 w-5" aria-hidden="true" />
              <Text variant="lg">Call {PHONE}</Text>
            </a>
          </div>
        </PhotoHero>

        {/* Contact details */}
        <section className="py-16 md:py-24">
          <Container size="xl">
            <div className="mb-12 text-center">
              <Text variant="h2">Get In Touch</Text>
              <Text variant="lg" className="mx-auto mt-4 max-w-2xl text-foreground-secondary">
                Tell us your date, venue and how many holes you would like. Hire starts from{" "}
                {`$${FROM_PRICE}`}.
              </Text>
            </div>

            <ul className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
              {contactInfo.map((item) => (
                <li key={item.title}>
                  <h3 className="flex items-center gap-2 text-sm font-semibold text-foreground-secondary">
                    <item.icon className="h-4 w-4 text-primary" aria-hidden="true" />
                    {item.title}
                  </h3>
                  <p className="mt-2 break-words text-xl font-bold">{item.details}</p>
                  <p className="mt-1 text-sm text-foreground-secondary">{item.description}</p>
                  <a
                    href={item.href}
                    className="mt-3 inline-flex min-h-11 items-center gap-2 font-medium text-primary underline hover:no-underline"
                  >
                    {item.action}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </section>

        {/* Areas */}
        <section id="service-areas" className="bg-background-secondary py-16 md:py-24">
          <Container size="xl">
            <div className="mx-auto max-w-3xl text-center">
              <Text variant="h2">Areas We Cover</Text>
              <Text variant="lg" className="mt-4 text-foreground-secondary">
                We are based in Palmerston North and travel to events across New Zealand. Delivery is
                priced by distance from Palmerston North.
              </Text>
              <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-3 text-lg">
                {locations.map((l) => (
                  <li key={l.path}>
                    <Link href={`/${l.path}`} className={linkClass}>
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
              <Text variant="base" className="mt-8 text-foreground-secondary">
                Not on the list? Call{" "}
                <a href={PHONE_HREF} className={linkClass}>
                  {PHONE}
                </a>{" "}
                and we will tell you what delivery to your venue costs.
              </Text>
            </div>
          </Container>
        </section>

        {/* Quote */}
        <section id="contact-form" className="py-16 md:py-24">
          <Container size="xl">
            <div className="mx-auto max-w-3xl text-center">
              <Text variant="h2">Get a Free Quote</Text>
              <Text variant="lg" className="mt-4 text-foreground-secondary">
                The booking form asks for your contact details, event date, location and number of
                holes, and shows an estimated price as you go. Bookings need a minimum of 48 hours
                notice.
              </Text>
              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <Link href="/book" className="btn-primary btn-lg inline-flex items-center gap-2">
                  Complete Booking Form
                  <ArrowRight className="h-5 w-5" aria-hidden="true" />
                </Link>
                <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center gap-2 font-medium text-primary underline hover:no-underline">
                  <Mail className="h-5 w-5" aria-hidden="true" />
                  Or email {EMAIL}
                </a>
              </div>
            </div>
          </Container>
        </section>
      </div>
    </>
  );
}
