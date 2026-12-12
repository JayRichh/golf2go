import { ChevronDown, Clock, Mail, MapPin, Phone } from "lucide-react";
import Link from "next/link";

import { Container } from "~/components/ui/Container";
import { PRICES_PATH, eventTypes } from "~/lib/event-types";
import { locations } from "~/lib/locations";
import { EMAIL, HOURS, PHONE, PHONE_HREF } from "~/lib/site";

const navigation = {
  company: [
    { name: "About Us", href: "/about" },
    { name: "Gallery", href: "/gallery" },
    { name: "Terms and Conditions", href: "/terms" },
  ],
  services: [
    { name: "Our Courses", href: "/courses" },
    { name: "Book Now", href: "/book" },
    { name: "Contact", href: "/contact" },
  ],
  // Derived from the data sources so new pages are linked automatically.
  locations: locations.map((l) => ({ name: `Mini Golf ${l.name}`, href: `/${l.path}` })),
  events: [
    ...eventTypes.map((e) => ({ name: e.name, href: `/${e.path}` })),
    { name: "Hire Prices", href: `/${PRICES_PATH}` },
  ],
  contact: [
    { name: "Email", value: EMAIL, href: `mailto:${EMAIL}`, icon: Mail },
    { name: "Phone", value: PHONE, href: PHONE_HREF, icon: Phone },
    { name: "Hours", value: HOURS.label, href: undefined, icon: Clock },
    { name: "Location", value: "Palmerston North, New Zealand", href: undefined, icon: MapPin },
  ],
};

const linkClass = "text-foreground-secondary transition-colors hover:text-foreground";

function LinkList({ items }: { items: { name: string; href: string }[] }) {
  return (
    <ul className="pb-2 sm:mt-2 sm:pb-0">
      {items.map((item) => (
        <li key={item.name}>
          <Link href={item.href} className={`inline-flex min-h-11 items-center ${linkClass}`}>
            {item.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

/**
 * Below sm a link group is a <details> that starts closed; from sm it is a plain open column.
 * Both are server-rendered and switched by CSS, so there is no layout shift and no JS.
 */
function LinkColumn({ title, items }: { title: string; items: { name: string; href: string }[] }) {
  return (
    <div>
      <details className="group border-b border-border sm:hidden">
        <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between font-semibold text-foreground [&::-webkit-details-marker]:hidden">
          {title}
          <ChevronDown
            className="h-5 w-5 text-primary transition-transform group-open:rotate-180"
            aria-hidden="true"
          />
        </summary>
        <LinkList items={items} />
      </details>
      <div className="hidden sm:block">
        <p className="font-semibold text-foreground">{title}</p>
        <LinkList items={items} />
      </div>
    </div>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <Container size="xl" className="px-3 py-8 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-3 sm:gap-12 lg:grid-cols-5">
          <LinkColumn title="Company" items={navigation.company} />
          <LinkColumn title="Services" items={navigation.services} />
          <LinkColumn title="Locations" items={navigation.locations} />
          <LinkColumn title="Events" items={navigation.events} />

          <div className="mt-8 sm:mt-0">
            <p className="font-semibold text-foreground">Contact</p>
            <ul className="mt-2">
              {navigation.contact.map((item) => (
                <li key={item.name} className="flex min-h-11 items-center gap-2">
                  <item.icon className="h-4 w-4 flex-shrink-0 text-primary" aria-hidden="true" />
                  {item.href ? (
                    <a href={item.href} className={`inline-flex min-h-11 items-center break-words ${linkClass}`}>
                      {item.value}
                    </a>
                  ) : (
                    <span className="text-foreground-secondary">{item.value}</span>
                  )}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 sm:flex-row">
          <Link href="/" className="inline-flex min-h-11 items-center text-xl font-bold text-primary hover:underline">
            Golf 2 Go
          </Link>
          <div className="flex flex-col items-center gap-2 text-foreground-secondary sm:items-end">
            <p>© {new Date().getFullYear()} Golf 2 Go. All rights reserved.</p>
            <p className="text-sm">
              Site by{" "}
              <a
                href="https://jayrich.dev"
                className="text-primary underline hover:no-underline"
                target="_blank"
                rel="noopener noreferrer"
              >
                jay
              </a>
            </p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
