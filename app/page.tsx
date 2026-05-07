import Link from "next/link";

const services = [
  "Web Development (React, Next.js, .NET)",
  "Mobile App Development",
  "AI/ML Solutions",
  "Custom Software Development",
  "API Development & Integration",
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

const projects = [
  "Multi-tenant CRM for a UAE startup",
  "Telehealth mobile app for UK clinics",
  "AI support assistant for an ecommerce brand",
];

export default function Home() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      <section className="hero-glow border-b border-slate-200">
        <div className="mx-auto grid w-full max-w-6xl gap-10 px-4 py-20 md:grid-cols-2 md:gap-14 md:px-6 md:py-28">
          <div className="space-y-6 fade-up">
            <p className="inline-block rounded-full border border-white/40 bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-white">
              SOFTWARE DEVELOPMENT PARTNER FOR GROWTH
            </p>
            <h1 className="text-4xl font-semibold leading-tight tracking-tight text-white md:text-5xl">
              Build faster. Scale smarter. Launch with confidence.
            </h1>
            <p className="max-w-xl text-slate-100 md:text-lg">
              XubrTech helps startups and growing businesses turn ideas into modern web,
              mobile, and AI-powered products. We deliver high-quality engineering with
              transparent communication and startup-friendly pricing.
            </p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Link
                href="/contact"
                className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-6 py-3 text-center font-semibold text-white transition hover:opacity-90"
              >
                Get Quote
              </Link>
              <Link
                href="/contact"
                className="rounded-full border border-white/60 px-6 py-3 text-center font-semibold text-white transition hover:bg-white/10"
              >
                Book Call
              </Link>
            </div>
          </div>
          <div className="fade-up rounded-2xl border border-white/30 bg-white/15 p-6 shadow-2xl backdrop-blur">
            <h2 className="mb-4 text-xl font-semibold text-white">Why clients choose XubrTech</h2>
            <ul className="space-y-3 text-sm text-slate-100 md:text-base">
              <li>Dedicated product team aligned with your business goals</li>
              <li>Weekly demos and clear progress reports</li>
              <li>Senior-level architecture for long-term scale</li>
              <li>Global delivery model with cost-efficient execution</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
        <h2 className="text-3xl font-semibold tracking-tight">Services overview</h2>
        <p className="mt-3 max-w-3xl text-slate-600">
          End-to-end software development for non-technical founders, startups, and
          established companies that need reliable product delivery.
        </p>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <div
              key={service}
              className="rounded-xl border border-slate-200 bg-[#f8faff] p-5 transition hover:border-indigo-300"
            >
              <p className="font-medium">{service}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-slate-200 bg-[#f7fafc]">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
          <h2 className="text-3xl font-semibold tracking-tight">Client testimonials</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {testimonials.map((item) => (
              <article key={item.name} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-slate-700">&quot;{item.quote}&quot;</p>
                <p className="mt-4 font-semibold">{item.name}</p>
                <p className="text-sm text-slate-500">{item.role}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6">
        <h2 className="text-3xl font-semibold tracking-tight">Portfolio highlights</h2>
        <p className="mt-3 text-slate-600">
          Real-world delivery across healthcare, logistics, SaaS, and ecommerce.
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {projects.map((project) => (
            <div key={project} className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
              <p className="font-medium">{project}</p>
            </div>
          ))}
        </div>
        <Link
          href="/portfolio"
          className="mt-8 inline-block rounded-full border border-slate-300 px-6 py-3 font-semibold transition hover:border-indigo-300 hover:text-indigo-700"
        >
          View Full Portfolio
        </Link>
      </section>

      <section className="border-t border-slate-200 bg-gradient-to-r from-indigo-50 to-teal-50">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-14 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <h2 className="text-3xl font-semibold tracking-tight">Ready to build with XubrTech?</h2>
            <p className="mt-2 text-slate-600">
              Tell us your idea and get a practical roadmap, timeline, and estimate.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Start Your Project
          </Link>
        </div>
      </section>
    </main>
  );
}
