import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import {
  formatPortfolioTags,
  getPortfolioBySlug,
  getPortfolioSlugs,
  getRelatedPortfolios,
  portfolioHeroSubtitle,
  portfolioOverviewBody,
  portfolioOverviewHeading,
  portfolioTeaser,
  type PortfolioRelatedCard,
} from "@/sanity/portfolio";

type Params = Promise<{ slug: string }>;

export async function generateStaticParams() {
  const slugs = await getPortfolioSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = await getPortfolioBySlug(slug);
  if (!study) {
    return { title: "Case study not found | XubrTech" };
  }
  return {
    title: `${study.title} | XubrTech Case Study`,
    description: portfolioHeroSubtitle(study),
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const study = await getPortfolioBySlug(slug);

  if (!study) {
    notFound();
  }

  const cmsRelated = (study.relatedProjects ?? []).filter(
    (r): r is PortfolioRelatedCard =>
      Boolean(r?._id && r?.slug),
  );
  const related =
    cmsRelated.length > 0
      ? cmsRelated
      : await getRelatedPortfolios(slug, 2);

  const firstNameWord = study.title.split(/\s+/)[0] ?? "your";

  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* HERO */}
      <section className="hero-night">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="fade-up">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-sm text-slate-400 transition hover:text-[#ffaa17]"
            >
              <span aria-hidden>←</span>
              Back to portfolio
            </Link>
          </div>

          <div className="mt-10 grid gap-12 md:grid-cols-12 md:gap-10">
            <div className="md:col-span-8 space-y-6 fade-up fade-up-delay-1">
              <div className="flex flex-wrap items-center gap-3">
                <span className="eyebrow">{formatPortfolioTags(study.tags)}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  #{String(study.orderNumber).padStart(2, "0")}
                </span>
              </div>
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
                {study.title}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                {portfolioHeroSubtitle(study)}
              </p>
            </div>

            <aside className="md:col-span-4 fade-up fade-up-delay-2">
              <div className="card-glass p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#ffaa17]">
                  At a glance
                </p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-slate-400">Categories</dt>
                    <dd className="mt-1 font-semibold text-white">
                      {formatPortfolioTags(study.tags)}
                    </dd>
                  </div>
                  {study.caseStudyLink ? (
                    <div>
                      <dt className="text-slate-400">Case study</dt>
                      <dd className="mt-1">
                        <a
                          href={study.caseStudyLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-[#ffaa17] underline-offset-4 hover:underline"
                        >
                          Open full write-up
                        </a>
                      </dd>
                    </div>
                  ) : null}
                </dl>
              </div>
            </aside>
          </div>

          {/* Metrics strip */}
          <div
            className={`mt-12 grid gap-4 ${
              study.stats.length <= 2
                ? "grid-cols-2"
                : study.stats.length === 3
                  ? "grid-cols-2 sm:grid-cols-3"
                  : "grid-cols-2 sm:grid-cols-4"
            }`}
          >
            {study.stats.map((m) => (
              <div
                key={`${study._id}-${m.label}`}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-5 text-center backdrop-blur"
              >
                <p className="text-2xl font-semibold tracking-tight md:text-3xl">
                  <span className="text-gold-gradient">{m.value}</span>
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
                  {m.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* OVERVIEW: Problem + Solution + Outcome */}
      <section className="bg-[--color-mist]">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="max-w-3xl">
            <span className="eyebrow-light">Overview</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
              {portfolioOverviewHeading(study.overviewHeading)}
            </h2>
            <p className="mt-3 text-slate-600">{portfolioOverviewBody(study)}</p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <article className="card-light p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                The challenge
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[--color-night]">Where they started</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{study.problem}</p>
            </article>

            <article className="card-light p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Our solution
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[--color-night]">What we built</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{study.solution}</p>
            </article>

            <article className="rounded-2xl border border-[#ffaa17]/30 bg-gradient-to-br from-[#fff7e6] to-white p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                The outcome
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[--color-night]">Where they are now</h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">{study.result}</p>
            </article>
          </div>
        </div>
      </section>

      {/* RELATED */}
      {related.length > 0 ? (
        <section className="bg-[--color-mist]">
          <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
            <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                <span className="eyebrow-light">More work</span>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
                  Other case studies.
                </h2>
              </div>
              <Link
                href="/portfolio"
                className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] transition hover:text-[#c97f0a]"
              >
                View all
                <span aria-hidden>→</span>
              </Link>
            </div>

            <div className="mt-10 grid gap-5 md:grid-cols-2">
              {related.map((rel) => (
                <Link key={rel._id} href={`/portfolio/${rel.slug}`} className="card-light block p-7">
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                    {formatPortfolioTags(rel.tags)}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-[--color-night]">{rel.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{portfolioTeaser(rel)}</p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#c97f0a]">
                    Read case study
                    <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ) : null}

      {/* CTA */}
      <section className="section-night">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
          <div className="max-w-xl">
            <span className="eyebrow">Your turn</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Want results
              <span className="text-gold-gradient"> like {firstNameWord}</span>?
            </h2>
            <p className="mt-3 text-slate-400">
              Tell us about your project — we&apos;ll respond within 24 hours with a practical plan.
            </p>
          </div>
          <Link href="/contact" className="btn-gold">
            Start a Conversation
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
