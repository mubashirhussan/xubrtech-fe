import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  caseStudies,
  getCaseStudyBySlug,
  getRelatedCaseStudies,
} from "../_data";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return caseStudies.map((cs) => ({ slug: cs.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) {
    return { title: "Case study not found | XubrTech" };
  }
  return {
    title: `${study.name} | XubrTech Case Study`,
    description: study.tagline,
  };
}

export default async function CaseStudyPage({ params }: { params: Params }) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  const related = getRelatedCaseStudies(slug, 2);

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
                <span className="eyebrow">{study.industry}</span>
                <span className="text-xs uppercase tracking-[0.14em] text-slate-500">
                  {study.year}
                </span>
              </div>
              <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
                {study.name}
              </h1>
              <p className="max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
                {study.tagline}
              </p>
            </div>

            <aside className="md:col-span-4 fade-up fade-up-delay-2">
              <div className="card-glass p-6">
                <p className="text-xs uppercase tracking-[0.18em] text-[#ffaa17]">
                  Project facts
                </p>
                <dl className="mt-4 space-y-4 text-sm">
                  <div>
                    <dt className="text-slate-400">Client</dt>
                    <dd className="mt-1 font-semibold text-white">
                      {study.client}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Duration</dt>
                    <dd className="mt-1 font-semibold text-white">
                      {study.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Team</dt>
                    <dd className="mt-1 font-semibold text-white">
                      {study.team}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-slate-400">Year</dt>
                    <dd className="mt-1 font-semibold text-white">
                      {study.year}
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>
          </div>

          {/* Metrics strip */}
          <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {study.metrics.map((m) => (
              <div
                key={m.label}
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
              The brief, the build, and the breakthrough.
            </h2>
            <p className="mt-3 text-slate-600">{study.summary}</p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            <article className="card-light p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                The challenge
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[--color-night]">
                Where they started
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {study.problem}
              </p>
            </article>

            <article className="card-light p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                Our solution
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[--color-night]">
                What we built
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {study.solution}
              </p>
            </article>

            <article className="rounded-2xl border border-[#ffaa17]/30 bg-gradient-to-br from-[#fff7e6] to-white p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                The outcome
              </p>
              <h3 className="mt-3 text-lg font-semibold text-[--color-night]">
                Where they are now
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {study.result}
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* APPROACH — dark */}
      <section className="section-night">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="max-w-2xl">
            <span className="eyebrow">Our approach</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              How we delivered.
            </h2>
            <p className="mt-3 text-slate-400">
              A senior team, predictable cadence, and decisions made in the
              open.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
            {study.approach.map((item) => (
              <div key={item.step} className="card-night p-6">
                <p className="text-sm font-semibold text-[#ffaa17]">
                  {item.step}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-white">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-400">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECH STACK */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="max-w-2xl">
            <span className="eyebrow-light">Tech stack</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
              The tools behind the build.
            </h2>
            <p className="mt-3 text-slate-600">
              Modern, proven, and chosen for long-term maintainability.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {study.techStack.map((group) => (
              <div key={group.category} className="card-light p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                  {group.category}
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-[--color-night]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIAL */}
      {study.testimonial && (
        <section className="section-night">
          <div className="mx-auto w-full max-w-4xl px-4 py-20 text-center md:px-6 md:py-24">
            <svg
              viewBox="0 0 24 24"
              className="mx-auto h-10 w-10 text-[#ffaa17]"
              fill="currentColor"
              aria-hidden
            >
              <path d="M7.17 6A5.17 5.17 0 002 11.17V18h6v-6.83H4.83A2.34 2.34 0 017.17 8.83V6zm10 0A5.17 5.17 0 0012 11.17V18h6v-6.83h-3.17A2.34 2.34 0 0117.17 8.83V6z" />
            </svg>
            <blockquote className="mt-6 text-2xl font-medium leading-relaxed text-white md:text-3xl">
              &ldquo;{study.testimonial.quote}&rdquo;
            </blockquote>
            <div className="mt-8 inline-flex items-center gap-3">
              <span className="grid h-11 w-11 place-items-center rounded-full bg-gradient-to-br from-[#ffc14d] to-[#ffaa17] font-bold text-[#0f172a]">
                {study.testimonial.name
                  .split(" ")
                  .map((n) => n[0])
                  .join("")}
              </span>
              <div className="text-left">
                <p className="font-semibold text-white">
                  {study.testimonial.name}
                </p>
                <p className="text-sm text-slate-400">
                  {study.testimonial.role}
                </p>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* RELATED */}
      {related.length > 0 && (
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
                <Link
                  key={rel.slug}
                  href={`/portfolio/${rel.slug}`}
                  className="card-light block p-7"
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                    {rel.industry}
                  </p>
                  <h3 className="mt-3 text-xl font-semibold text-[--color-night]">
                    {rel.name}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {rel.tagline}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-[#c97f0a]">
                    Read case study
                    <span aria-hidden>→</span>
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="section-night">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
          <div className="max-w-xl">
            <span className="eyebrow">Your turn</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Want results
              <span className="text-gold-gradient"> like {study.client.split(" ")[0]}</span>?
            </h2>
            <p className="mt-3 text-slate-400">
              Tell us about your project — we&apos;ll respond within 24 hours
              with a practical plan.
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
