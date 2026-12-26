import { Flag } from "lucide-react";
import type { Locale } from "@/content";
import type { Dictionary } from "@/content/types";
import type { Ctf as CtfEntry } from "@/lib/content";
import { BackLink, ProofLinks, Reveal, SectionHeader, ViewAllLink } from "./ui";

type Props = {
  ctf: Dictionary["ctf"];
  certs: Dictionary["certs"];
  common: Dictionary["common"];
  lang: Locale;
  items: CtfEntry[];
  preview?: boolean;
};

export default function Ctf({ ctf, certs, common, lang, items, preview }: Props) {
  const list = preview
    ? [...items.filter((c) => c.featured), ...items.filter((c) => !c.featured)].slice(0, 3)
    : items;

  return (
    <section
      id="ctf"
      className={`relative overflow-hidden ${preview ? "border-t border-line py-20 sm:py-28" : "pt-28 pb-20 sm:pt-32 sm:pb-28"}`}
    >
      <div className="relative mx-auto max-w-7xl px-5 sm:px-8">
        {!preview && <BackLink href={`/${lang}`}>{common.back}</BackLink>}
        <SectionHeader
          as={preview ? "h2" : "h1"}
          label={ctf.label}
          title={ctf.title}
          intro={ctf.intro}
          aside={preview && <ViewAllLink href={`/${lang}/ctf`}>{common.viewAll}</ViewAllLink>}
        />

        {list.length === 0 && <p className="text-muted">{ctf.empty}</p>}

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {list.map((c, i) => (
            <Reveal key={c.slug} delay={(i % 3) * 0.08} className={preview && i === 2 && list.length === 3 ? "md:col-span-2 lg:col-span-1" : undefined}>
              <article className="flex h-full flex-col justify-between rounded-3xl border border-line bg-surface p-7 transition-all duration-300 hover:-translate-y-1 hover:border-accent">
                <div>
                  <div className="mb-6 flex items-start justify-between gap-4">
                    {c.rank ? (
                      <p>
                        <span className="block font-mono text-xs text-muted">{ctf.rank}</span>
                        <span className="mt-1 block font-display text-5xl font-semibold tracking-tight">
                          <span className="text-accent">#</span>
                          {c.rank}
                          {c.rankTotal && <span className="ml-2 text-lg font-medium text-muted">/ {c.rankTotal}</span>}
                        </span>
                      </p>
                    ) : (
                      <p>
                        <span className="block font-mono text-xs text-muted">{ctf.participation}</span>
                        <Flag className="mt-3 h-9 w-9 text-accent" strokeWidth={1.6} aria-hidden />
                      </p>
                    )}
                    <span className="shrink-0 font-mono text-xs text-muted">{c.dateLabel}</span>
                  </div>
                  {c.organizer && (
                    <p className="font-mono text-xs uppercase tracking-wider text-accent">{c.organizer}</p>
                  )}
                  <h3 className="mt-2 font-display text-xl font-semibold tracking-tight">{c.name}</h3>
                  {c.team && (
                    <p className="mt-1 text-sm">
                      <span className="text-muted">{ctf.team} · </span>
                      {c.team}
                    </p>
                  )}
                  <p className="mt-3 text-sm leading-relaxed text-muted">{c.summary}</p>
                </div>
                <ProofLinks pdf={c.pdf} url={c.credentialUrl} labels={certs} />
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
