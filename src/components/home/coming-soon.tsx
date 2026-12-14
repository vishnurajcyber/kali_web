import { comingSoon } from "@/lib/divisions";

export function ComingSoon() {
  return (
    <section className="border-b border-border py-20 sm:py-24">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <p className="font-mono text-xs uppercase tracking-[var(--tracking-label)] text-accent">
          Notice · Coming soon
        </p>
        <h2 className="mt-3 max-w-2xl font-display text-4xl tracking-[var(--tracking-display)] sm:text-5xl">
          Two new products are on the way.
        </h2>
        <div className="mt-12 grid gap-4 md:grid-cols-2">
          {comingSoon.map((p, i) => (
            <article
              key={p.name}
              className="rounded-2xl bg-card p-2 shadow-[var(--shadow-border)]"
            >
              <div className="h-full rounded-xl bg-background px-5 py-6">
                <p className="font-mono text-xs uppercase tracking-[var(--tracking-label)] text-subtle">
                  Coming soon · {String(i + 1).padStart(2, "0")} · {p.for}
                </p>
                <h3 className="mt-4 font-display text-3xl tracking-[var(--tracking-display)]">
                  {p.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {p.body}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
