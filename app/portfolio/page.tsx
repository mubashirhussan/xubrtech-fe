import Link from "next/link";

import {
  formatPortfolioTags,
  getPortfolioList,
} from "@/sanity/portfolio";

export default async function PortfolioPage() {
  const projects = await getPortfolioList();

  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* HERO */}
      <section className="hero-night">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 md:px-6 md:py-28">
          <div className="max-w-3xl fade-up">
            <span className="eyebrow">Portfolio</span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              Real products. Real{" "}
              <span className="text-gold-gradient">results</span>.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              A selection of recent work showing how we solve practical challenges and deliver measurable
              outcomes for ambitious teams.
            </p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="bg-[--color-mist]">
        <div className="mx-auto w-full max-w-6xl space-y-8 px-4 py-20 md:px-6 md:py-24">
          {projects.length === 0 ? (
            <p className="rounded-xl border border-slate-200 bg-white p-8 text-center text-slate-600">
              No portfolio items yet. Add documents in Sanity (type &quot;portfolio&quot;).
            </p>
          ) : (
            projects.map((project) => (
              <Link
                key={project._id}
                href={`/portfolio/${project.slug}`}
                className="card-light group block overflow-hidden p-7 md:p-9"
              >
                <div className="grid gap-8 md:grid-cols-12">
                  <div className="md:col-span-5 space-y-5">
                    <div className="flex items-center gap-3">
                      <span className="num-badge">
                        {String(project.orderNumber).padStart(2, "0")}
                      </span>
                      <span className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                        {formatPortfolioTags(project.tags)}
                      </span>
                    </div>
                    <h2 className="text-2xl font-semibold tracking-tight text-[--color-night] md:text-3xl">
                      {project.title}
                    </h2>

                    <div className="grid grid-cols-3 gap-3 pt-2">
                      {project.stats.slice(0, 3).map((m) => (
                        <div
                          key={`${project._id}-${m.label}`}
                          className="rounded-xl border border-[#ffaa17]/25 bg-white p-3 text-center"
                        >
                          <p className="text-lg font-semibold text-[--color-night] md:text-xl">
                            <span className="text-gold-gradient">{m.value}</span>
                          </p>
                          <p className="mt-1 text-[10px] uppercase tracking-[0.12em] text-slate-500">
                            {m.label}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="md:col-span-7 space-y-5">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                        Problem
                      </p>
                      <p className="mt-2 leading-relaxed text-slate-600">{project.problem}</p>
                    </div>
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                        Solution
                      </p>
                      <p className="mt-2 leading-relaxed text-slate-600">{project.solution}</p>
                    </div>
                    <div className="rounded-xl border border-[#ffaa17]/25 bg-[#fff7e6]/60 p-4">
                      <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                        Result
                      </p>
                      <p className="mt-2 leading-relaxed text-slate-700">{project.result}</p>
                    </div>

                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-[#c97f0a]">
                      Read case study
                      <span
                        aria-hidden
                        className="transition-transform duration-200 group-hover:translate-x-1"
                      >
                        →
                      </span>
                    </span>
                  </div>
                </div>
              </Link>
            ))
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="section-night">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
          <div className="max-w-xl">
            <span className="eyebrow">Your turn</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Want similar results
              <span className="text-gold-gradient"> for your business</span>?
            </h2>
            <p className="mt-3 text-slate-400">
              Let&apos;s map your challenge to a technical strategy and execution plan.
            </p>
          </div>
          <Link href="/contact" className="btn-gold">
            Schedule a Discovery Call
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
