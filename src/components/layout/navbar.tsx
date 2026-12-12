"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container } from "~/components/ui/Container";

const navigation = [
  { name: "Courses", href: "/courses" },
  { name: "Gallery", href: "/gallery" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the open menu and puts focus back on the toggle.
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setIsMobileMenuOpen(false);
      toggleRef.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [isMobileMenuOpen]);

  return (
    <nav className="sticky top-0 z-50 border-b border-border bg-background shadow-sm">
      <Container size="xl" className="px-3 sm:px-3 md:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between gap-2 sm:gap-4">
          <div className="flex items-center gap-4 md:gap-8">
            <Link 
              href="/" 
              className="flex items-center transition-transform hover:scale-[0.98]"
              aria-label="Golf 2 Go Home"
            >
              <div className="relative h-8 w-[80px] sm:h-10 sm:w-[120px]">
                <Image
                  src="/5-cropped-golf2go-logo-1.jpg"
                  alt="Golf 2 Go"
                  fill
                  className="object-contain"
                  priority
                  sizes="(min-width: 640px) 120px, 80px"
                />
              </div>
            </Link>
            <div className="hidden md:flex md:gap-2">
              {navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    className={`group relative inline-flex items-center px-3 py-2 text-base font-medium transition-colors ${
                      isActive 
                        ? "text-primary" 
                        : "text-foreground-secondary hover:text-primary"
                    }`}
                    aria-current={isActive ? "page" : undefined}
                  >
                    {item.name}
                    {isActive && (
                      <span className="absolute bottom-0 left-0 h-0.5 w-full bg-primary" />
                    )}
                    <span className={`absolute bottom-0 left-0 h-0.5 w-0 bg-primary transition-all duration-200 group-hover:w-full ${isActive ? 'hidden' : ''}`} />
                  </Link>
                );
              })}
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-3 md:gap-4">
            {/* Always visible call link: icon-only 44px target below lg, number from lg up */}
            <a
              href="tel:021849931"
              className="inline-flex h-11 min-w-11 items-center justify-center gap-1.5 text-sm font-medium text-foreground-secondary transition-colors hover:text-primary md:gap-2 md:text-base"
              aria-label="Call us at 021 849931"
            >
              <svg
                className="h-5 w-5 flex-shrink-0 lg:h-4 lg:w-4"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
                />
              </svg>
              <span className="hidden whitespace-nowrap lg:inline">021 849931</span>
            </a>
            <Link 
              href="/book" 
              className="btn-primary inline-flex min-h-11 whitespace-nowrap"
              aria-label="Book Now"
            >
              Book Now
            </Link>

            <button
              ref={toggleRef}
              type="button"
              className="inline-flex h-11 w-11 items-center justify-center rounded-md text-foreground-secondary transition-colors hover:bg-background-secondary hover:text-primary md:hidden"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              aria-label="Toggle menu"
            >
              <span className="sr-only">
                {isMobileMenuOpen ? "Close menu" : "Open menu"}
              </span>
              {isMobileMenuOpen ? (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                  stroke="currentColor"
                  aria-hidden="true"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div
          id="mobile-menu"
          className={`transform overflow-hidden transition-all duration-300 ease-in-out md:hidden ${
            isMobileMenuOpen ? "max-h-96" : "max-h-0"
          }`}
          {...(!isMobileMenuOpen ? ({ inert: "" } as Record<string, unknown>) : {})}
        >
          <div className="space-y-1 pb-3 pt-2">
            {navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.name}
                  href={item.href}
                  className={`block px-3 py-2.5 text-base font-medium transition-colors ${
                    isActive 
                      ? "bg-primary-subtle text-primary" 
                      : "text-foreground-secondary hover:bg-background-secondary hover:text-primary"
                  }`}
                  onClick={() => setIsMobileMenuOpen(false)}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.name}
                </Link>
              );
            })}
          </div>
        </div>
      </Container>
    </nav>
  );
}
