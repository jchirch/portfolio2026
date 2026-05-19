import { Section } from "@/components/section";
import { skillGroups } from "@/data/skills";

export function Skills() {
  return (
    <Section id="skills" eyebrow="03 / Stack" title="Skills & Tools">
      <div className="grid gap-6 md:grid-cols-2">
        {skillGroups.map((group) => (
          <div
            key={group.title}
            className="rounded-xl border border-border bg-surface p-6"
          >
            <h3 className="mb-5 font-mono text-sm uppercase tracking-[0.2em] text-muted">
              {group.title}
            </h3>
            <ul className="flex flex-wrap gap-3">
              {group.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="group relative flex h-16 w-16 items-center justify-center rounded-lg border border-border bg-background p-2 transition-colors hover:border-accent"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={skill.icon}
                    alt={skill.name}
                    loading="lazy"
                    className="h-full w-full object-contain transition-transform group-hover:scale-110"
                  />
                  <span
                    role="tooltip"
                    className="pointer-events-none absolute -top-2 left-1/2 z-10 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-md border border-border bg-surface px-2 py-1 font-mono text-xs text-foreground opacity-0 shadow-md transition-opacity duration-150 group-hover:opacity-100 group-focus-within:opacity-100"
                  >
                    {skill.name}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  );
}
