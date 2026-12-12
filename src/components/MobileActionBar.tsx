"use client";

import { ArrowRight, Phone } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";

import { PHONE, PHONE_HREF } from "~/lib/site";

/** Call and quote buttons fixed to the bottom of small screens. Not on /book, where the form is the quote. */
export function MobileActionBar() {
  if (usePathname() === "/book") return null;
  return (
    <>
      {/* Spacer so the fixed bar never covers the end of the footer */}
      <div className="h-[calc(4rem+env(safe-area-inset-bottom))] md:hidden" aria-hidden="true" />
      <nav
        aria-label="Call or get a quote"
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-2 gap-2 border-t border-border bg-white px-3 pt-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-lg md:hidden"
      >
        <a
          href={PHONE_HREF}
          aria-label={`Call ${PHONE}`}
          className="btn-outline inline-flex min-h-11 items-center justify-center gap-2 text-base"
        >
          <Phone className="h-5 w-5" aria-hidden="true" />
          Call
        </a>
        <Link href="/book" className="btn-primary inline-flex min-h-11 items-center justify-center gap-2 text-base">
          Get a Quote
          <ArrowRight className="h-5 w-5" aria-hidden="true" />
        </Link>
      </nav>
    </>
  );
}
