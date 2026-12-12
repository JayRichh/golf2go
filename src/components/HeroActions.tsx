import { ArrowRight } from "lucide-react";
import Link from "next/link";


/**
 * Split an intro into its first sentence (hero lede) and the rest (opening body paragraph).
 * A lede that is only a question would leave the hero unanswered, so it takes the next sentence too.
 */
export function splitLede(intro: string): [string, string] {
  const sentences = intro.split(/(?<=[.?!])\s+/);
  const take = sentences[0].endsWith("?") && sentences.length > 1 ? 2 : 1;
  return [sentences.slice(0, take).join(" "), sentences.slice(take).join(" ")];
}

/** The hero's quote button and courses link, styled for the dark photo scrim. */
export function HeroActions({
  quoteLabel = "Get a Hire Quote",
  coursesLabel = "View Our Courses",
}: {
  quoteLabel?: string;
  coursesLabel?: string;
}) {
  return (
    <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
      <Link href="/book" className="btn-primary inline-flex items-center gap-2 px-8 py-3">
        <span className="text-lg">{quoteLabel}</span>
        <ArrowRight className="h-5 w-5" aria-hidden="true" />
      </Link>
      <Link href="/courses" className="btn-outline-inverse inline-flex items-center gap-2 px-8 py-3">
        <span className="text-lg">{coursesLabel}</span>
      </Link>
    </div>
  );
}
