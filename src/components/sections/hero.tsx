import Image from "next/image";
import { Mail, MapPin, Phone, FileText } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/brand-icons";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-border/60"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 opacity-60"
        style={{
          background:
            "radial-gradient(60% 50% at 15% 0%, color-mix(in oklab, var(--accent) 22%, transparent), transparent 70%), radial-gradient(40% 40% at 100% 100%, color-mix(in oklab, var(--accent) 16%, transparent), transparent 70%)",
        }}
      />
      <div className="mx-auto grid max-w-6xl gap-12 px-6 py-24 sm:py-28 md:grid-cols-[auto_1fr] md:items-center md:gap-16">
        <div className="relative mx-auto h-48 w-48 shrink-0 sm:h-60 sm:w-60 md:h-72 md:w-72">
          <div
            aria-hidden
            className="absolute -inset-2 rounded-full bg-accent/20 blur-2xl"
          />
          <div className="relative h-full w-full overflow-hidden rounded-full border-2 border-accent/60 ring-4 ring-background">
            <Image
              src={site.profileImage}
              alt={`${site.name} headshot`}
              fill
              sizes="(min-width: 768px) 18rem, 15rem"
              priority
              className="object-cover"
            />
          </div>
        </div>
        <div>
          <div data-party-window>
            <h1 className="text-4xl font-semibold tracking-tight sm:text-5xl md:text-6xl">
              {site.name}
            </h1>
            <p className="mt-3 text-lg text-muted sm:text-xl">
              {site.title}
              <span className="mx-2 text-border">/</span>
              <span className="text-foreground/80">Angular · TypeScript · Go · Next.js</span>
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
              <li className="inline-flex items-center gap-2">
                <MapPin className="h-4 w-4 text-accent" />
                {site.location}
              </li>
              <li className="inline-flex items-center gap-2">
                <Phone className="h-4 w-4 text-accent" />
                <a href={`tel:${site.phone}`} className="hover:text-foreground">
                  {site.phone}
                </a>
              </li>
              <li className="inline-flex items-center gap-2">
                <Mail className="h-4 w-4 text-accent" />
                <a
                  href={`mailto:${site.email}`}
                  className="hover:text-foreground"
                >
                  {site.email}
                </a>
              </li>
            </ul>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={site.resumeUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              <FileText className="h-4 w-4" />
              View Resume
            </a>
            <a
              href={site.socials.github.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <GithubIcon className="h-4 w-4" />
              GitHub
            </a>
            <a
              href={site.socials.linkedin.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-border bg-surface px-4 py-2 text-sm font-medium transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedinIcon className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
