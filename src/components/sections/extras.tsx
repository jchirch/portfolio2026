import { Section } from "@/components/section";
import { languages, volunteering } from "@/data/extras";

function Dots({ filled, total = 5 }: { filled: number; total?: number }) {
  return (
    <span className="inline-flex gap-1">
      {Array.from({ length: total }).map((_, i) => (
        <span
          key={i}
          className={`h-2 w-2 rounded-full ${
            i < filled ? "bg-accent" : "bg-border"
          }`}
        />
      ))}
    </span>
  );
}

export function Extras() {
  return (
    <Section id="extras" eyebrow="06 / Beyond" title="Volunteering & Languages">
      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-xl border border-border bg-surface p-6">
          <h3 className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-muted">
            Volunteering
          </h3>
          <ul className="space-y-5">
            {volunteering.map((v) => (
              <li key={v.title}>
                <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <p className="font-medium">{v.title}</p>
                  <span className="font-mono text-xs text-muted">{v.date}</span>
                </div>
                <p className="mt-1 text-sm text-muted">{v.description}</p>
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-xl border border-border bg-surface p-6">
          <h3 className="mb-4 font-mono text-sm uppercase tracking-[0.2em] text-muted">
            Languages
          </h3>
          <ul className="space-y-3">
            {languages.map((l) => (
              <li
                key={l.name}
                className="flex items-center justify-between gap-4"
              >
                <span>
                  <span className="font-medium">{l.name}</span>
                  <span className="ml-2 text-sm text-muted">({l.level})</span>
                </span>
                <Dots filled={l.dots} />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
