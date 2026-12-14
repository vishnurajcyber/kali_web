import { createFileRoute } from "@tanstack/react-router";
import { company } from "@/lib/site";
import { AGS3_LITE_DEMO_URL } from "@/lib/divisions";

export const Route = createFileRoute("/contact")({
  component: ContactPage,
  head: () => ({
    meta: [
      { title: "Contact · Kaliyugaa" },
      {
        name: "description",
        content:
          "Request a Kaliyugaa AGS3 briefing for BPO automation, IT support, or marketing and business analysis.",
      },
    ],
  }),
});

function ContactPage() {
  return (
    <main>
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-24">
          <p className="font-mono text-xs uppercase tracking-[var(--tracking-label)] text-accent">
            Briefing
          </p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl tracking-[var(--tracking-display)] sm:text-6xl">
            Tell us the queue.
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground">
            Start with one line — care, tech, voice, or back-office. We reply
            with a working plan, not a deck of logos.
          </p>
          <dl className="mt-10 space-y-5">
            <div>
              <dt className="font-mono text-xs uppercase tracking-[var(--tracking-label)] text-subtle">
                Operations
              </dt>
              <dd className="mt-1 text-sm text-foreground">
                {company.city}, {company.region}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[var(--tracking-label)] text-subtle">
                Briefings
              </dt>
              <dd className="mt-1 text-sm">
                <a
                  href={`mailto:${company.email}`}
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  {company.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="font-mono text-xs uppercase tracking-[var(--tracking-label)] text-subtle">
                Experience AGS3
              </dt>
              <dd className="mt-1 text-sm">
                <a
                  href={AGS3_LITE_DEMO_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-foreground underline-offset-4 hover:underline"
                >
                  Try AGS3 Lite
                </a>
                <span className="block text-xs text-muted-foreground">
                  A web call from your browser — the live demo.
                </span>
              </dd>
            </div>
          </dl>
        </div>
      </section>
    </main>
  );
}
