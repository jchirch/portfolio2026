import { Section } from "@/components/section";
import { education } from "@/data/education";

export function Education() {
  return (
    <Section id="education" eyebrow="05 / Learning" title="Education">
      <ol className="relative space-y-10 border-l border-border pl-8">
        {education.map((item) => (
          <li key={item.school} className="relative">
            <span className="absolute -left-[37px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-background" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <h3 className="text-lg font-semibold tracking-tight">
                {item.school}
              </h3>
              <span className="font-mono text-xs text-muted">{item.date}</span>
            </div>
            {item.grade && (
              <p className="mt-0.5 font-mono text-xs text-accent">{item.grade}</p>
            )}
            <ul className="mt-3 space-y-1.5 text-sm text-foreground/80">
              {item.bullets.map((b, i) => (
                <li key={i} className="relative pl-4">
                  <span className="absolute left-0 top-2 h-1.5 w-1.5 rounded-full bg-accent/60" />
                  {b}
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Section>
  );
}
