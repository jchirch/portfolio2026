import { MapPin } from "lucide-react";
import { Section } from "@/components/section";
import { about } from "@/data/about";
import { site } from "@/data/site";

export function About() {
  return (
    <Section id="about" eyebrow="01 / About" title={about.heading}>
      <div className="grid gap-8 md:grid-cols-3">
        <div className="space-y-5 text-base leading-relaxed text-muted md:col-span-2">
          {about.paragraphs.map((p, i) => (
            <p key={i}>{p}</p>
          ))}
        </div>
        <aside className="rounded-lg border border-border bg-surface p-6">
          <p className="mb-2 flex items-center gap-2 font-mono text-xs uppercase tracking-[0.2em] text-accent">
            <MapPin className="h-3.5 w-3.5" />
            Preferred locations
          </p>
          <p className="text-sm text-foreground/90">
            {about.preferredLocations}
          </p>
          <div className="mt-6 border-t border-border pt-4 text-sm text-muted">
            <p>
              Check out my{" "}
              <a
                href={site.resumeUrl}
                target="_blank"
                rel="noreferrer"
                className="font-medium text-accent hover:text-accent-hover"
              >
                resume
              </a>
              &nbsp;— let&apos;s collaborate.
            </p>
          </div>
        </aside>
      </div>
    </Section>
  );
}
