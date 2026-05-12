import Link from "next/link";

import {
  formatPortfolioTags,
  getPortfolioList,
  portfolioTeaser,
} from "@/sanity/portfolio";

const services = [
  {
    title: "Web Development",
    desc: "Production-grade web platforms with React, Next.js, and .NET.",
  },
  {
    title: "Mobile Apps",
    desc: "Cross-platform iOS & Android apps with native-quality UX.",
  },
  {
    title: "AI / ML Solutions",
    desc: "Smart assistants, automation, and predictive intelligence.",
  },
  {
    title: "Custom Software",
    desc: "Tailored systems built around your operations and growth.",
  },
  {
    title: "API & Integrations",
    desc: "Reliable APIs and third-party integrations that scale cleanly.",
  },
  {
    title: "Cloud & DevOps",
    desc: "Secure cloud infrastructure with CI/CD pipelines and monitoring.",
  },
];

const testimonials = [
  {
    quote:
      "XubrTech turned our idea into a polished SaaS product in under 12 weeks. Their communication and speed were exceptional.",
    name: "Sara Mitchell",
    role: "Founder, FinGrow",
  },
  {
    quote:
      "We reduced manual operations by 65% after XubrTech built our custom internal platform. They felt like an in-house team.",
    name: "Ahmed Khan",
    role: "COO, Nova Logistics",
  },
  {
    quote:
      "From architecture to deployment, they made complex decisions easy for our non-technical team.",
    name: "David Laurent",
    role: "CEO, CareBridge",
  },
];

const stats = [
  { value: "50+", label: "Products shipped" },
  { value: "12", label: "Countries served" },
  { value: "98%", label: "On-time delivery" },
  { value: "4.9/5", label: "Avg. client rating" },
];

export default async function Home() {
  const portfolios = await getPortfolioList();
  const projects = portfolios.slice(0, 3).map((p) => ({
    slug: p.slug,
    name: p.title,
    tag: formatPortfolioTags(p.tags),
    desc: portfolioTeaser(p),
  }));

  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* HERO */}
      <section className="hero-night">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-4 py-24 md:grid-cols-12 md:gap-10 md:px-6 md:py-32">
          <div className="md:col-span-7 space-y-7 fade-up">
            <span className="eyebrow">
              Premium Software Studio
            </span>
            <h1 className="text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              Engineering modern products with{" "}
              <span className="text-gold-gradient">precision</span> and{" "}
              <span className="text-gold-gradient">ambition</span>.
            </h1>
            <p className="max-w-xl text-base leading-relaxed text-slate-300 md:text-lg">
              XubrTech partners with founders and growing companies to build web,
              mobile, and AI-powered software — engineered for performance,
              designed for scale.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn-gold">
                Get a Quote
                <span aria-hidden>→</span>
              </Link>
              <Link href="/portfolio" className="btn-ghost-light">
                View Our Work
              </Link>
            </div>
            <div className="flex items-center gap-3 pt-4 text-xs text-slate-400">
              <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
              <span className="uppercase tracking-[0.18em]">
                Accepting select projects · Q3
              </span>
            </div>
          </div>

          <div className="md:col-span-5 fade-up fade-up-delay-1">
            <div className="card-glass p-6 md:p-7">
              <p className="text-xs uppercase tracking-[0.18em] text-[#ffaa17]">
                Why teams choose us
              </p>
              <h2 className="mt-3 text-xl font-semibold text-white">
                A senior team that ships.
              </h2>
              <ul className="mt-5 space-y-4 text-sm text-slate-200 md:text-[15px]">
                {[
                  "Senior engineers aligned with your product goals",
                  "Weekly demos with transparent progress reports",
                  "Architecture built for long-term scale",
                  "Cost-efficient global delivery, on your timezone",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="mt-1 grid h-5 w-5 place-items-center rounded-full bg-[#ffaa17]/15 text-[#ffaa17]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="h-3 w-3"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Stats strip */}
        <div className="relative border-t border-white/10 bg-white/[0.02]">
          <div className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-y-8 px-4 py-10 md:grid-cols-4 md:px-6">
            {stats.map((stat) => (
              <div key={stat.label} className="text-center md:text-left">
                <p className="text-3xl font-semibold tracking-tight text-white md:text-4xl">
                  <span className="text-gold-gradient">{stat.value}</span>
                </p>
                <p className="mt-1 text-xs uppercase tracking-[0.14em] text-slate-400">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="bg-[--color-mist]">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow-light">What we do</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
                A full-stack studio for ambitious products.
              </h2>
              <p className="mt-3 text-slate-600">
                End-to-end software development for non-technical founders,
                startups, and established companies that need reliable product
                delivery.
              </p>
            </div>
            <Link
              href="/services"
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] transition hover:text-[#c97f0a]"
            >
              Explore all services
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, idx) => (
              <article key={service.title} className="card-light p-6">
                <span className="num-badge">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[--color-night]">
                  {service.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {service.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS — dark */}
      <section className="section-night">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="text-center">
            <span className="eyebrow">Client voices</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Trusted by founders who ship.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Real results from teams who chose XubrTech as their long-term
              technology partner.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="card-night p-6">
                <svg
                  viewBox="0 0 24 24"
                  className="h-7 w-7 text-[#ffaa17]"
                  fill="currentColor"
                  aria-hidden
                >
                  <path d="M7.17 6A5.17 5.17 0 002 11.17V18h6v-6.83H4.83A2.34 2.34 0 017.17 8.83V6zm10 0A5.17 5.17 0 0012 11.17V18h6v-6.83h-3.17A2.34 2.34 0 0117.17 8.83V6z" />
                </svg>
                <p className="mt-4 text-[15px] leading-relaxed text-slate-200">
                  &ldquo;{item.quote}&rdquo;
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="grid h-9 w-9 place-items-center rounded-full bg-gradient-to-br from-[#ffc14d] to-[#ffaa17] text-sm font-bold text-[#0f172a]">
                    {item.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {item.name}
                    </p>
                    <p className="text-xs text-slate-400">{item.role}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PORTFOLIO */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div className="max-w-2xl">
              <span className="eyebrow-light">Selected work</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
                Outcomes, not just deliverables.
              </h2>
              <p className="mt-3 text-slate-600">
                Real-world delivery across healthcare, logistics, SaaS, and
                ecommerce.
              </p>
            </div>
            <Link
              href="/portfolio"
              className="hidden md:inline-flex items-center gap-2 text-sm font-semibold text-[#0f172a] transition hover:text-[#c97f0a]"
            >
              View full portfolio
              <span aria-hidden>→</span>
            </Link>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {projects.map((project) => (
              <Link
                key={project.slug}
                href={`/portfolio/${project.slug}`}
                className="card-light group block p-6"
              >
                <p className="text-xs uppercase tracking-[0.14em] text-[#c97f0a]">
                  {project.tag}
                </p>
                <h3 className="mt-3 text-lg font-semibold text-[--color-night]">
                  {project.name}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {project.desc}
                </p>
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-[#c97f0a]">
                  Read case study
                  <span
                    aria-hidden
                    className="transition-transform duration-200 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </div>
              </Link>
            ))}
          </div>

          <div className="mt-10 flex md:hidden">
            <Link href="/portfolio" className="btn-gold">
              View Full Portfolio
            </Link>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-night">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
          <div className="max-w-2xl">
            <span className="eyebrow">Start here</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ready to build something
              <span className="text-gold-gradient"> exceptional</span>?
            </h2>
            <p className="mt-3 text-slate-400">
              Tell us your idea — we&apos;ll respond with a practical roadmap,
              timeline, and estimate within 24 hours.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Link href="/contact" className="btn-gold">
              Start Your Project
              <span aria-hidden>→</span>
            </Link>
            <Link href="/services" className="btn-ghost-light">
              See What We Do
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
