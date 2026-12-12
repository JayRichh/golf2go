import { Loader2 } from "lucide-react";

import { Container } from "~/components/ui/Container";

export default function Loading() {
  return (
    <div className="min-h-[50vh] bg-background">
      <Container
        size="lg"
        className="flex min-h-[50vh] flex-col items-center justify-center text-center"
      >
        <div role="status" className="flex flex-col items-center">
          <Loader2 className="h-10 w-10 text-primary motion-safe:animate-spin" aria-hidden="true" />
          <p className="mt-6 text-lg font-medium text-foreground">Loading the page…</p>
        </div>
      </Container>
    </div>
  );
}
