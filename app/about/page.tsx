import Link from "next/link";

const values = [
  {
    title: "Business-first development",
    desc: "Every feature is aligned with ROI, user value, and long-term product goals — never code for code's sake.",
  },
  {
    title: "Clear communication",
    desc: "Weekly updates, transparent milestones, and plain-English explanations for non-technical founders.",
  },
  {
    title: "Built for scale",
    desc: "We design robust architecture from day one so your product grows without expensive rewrites.",
  },
  {
    title: "Reliable partnership",
    desc: "Clients choose us for long-term collaboration — not one-off projects you have to babysit.",
  },
];

const expertise = [
  "React, Next.js, .NET, Node.js",
  "React Native & Flutter mobile",
  "AI/ML, OpenAI, LangChain",
  "PostgreSQL, SQL Server, Redis",
  "Azure, AWS, Vercel, Docker",
  "Product design & UX systems",
];

export default function AboutPage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* HERO */}
      <section className="hero-night">
        <div className="mx-auto w-full max-w-5xl px-4 py-24 md:px-6 md:py-28">
          <div className="max-w-3xl fade-up">
            <span className="eyebrow">About XubrTech</span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              A studio built for{" "}
              <span className="text-gold-gradient">founders</span> who
              demand more.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              We started XubrTech to help founders and businesses launch
              software products without the stress of hiring and managing a
              full engineering team from day one. Today, we partner globally to
              design, build, and scale digital solutions that create measurable
              business impact.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION + VISION */}
      <section className="bg-[--color-mist]">
        <div className="mx-auto grid w-full max-w-5xl gap-6 px-4 py-20 md:grid-cols-2 md:px-6 md:py-24">
          <article className="card-light p-7">
            <span className="eyebrow-light">Mission</span>
            <h2 className="mt-4 text-2xl font-semibold text-[--color-night]">
              Make world-class engineering accessible.
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              We bring senior-level software development to startups and SMBs
              through transparent collaboration, technical excellence, and
              practical product thinking — without enterprise overhead.
            </p>
          </article>
          <article className="card-light p-7">
            <span className="eyebrow-light">Vision</span>
            <h2 className="mt-4 text-2xl font-semibold text-[--color-night]">
              The most trusted technology partner.
            </h2>
            <p className="mt-3 leading-relaxed text-slate-600">
              Become the go-to global engineering team for ambitious companies
              that want to innovate quickly, scale sustainably, and outperform
              their competition.
            </p>
          </article>
        </div>
      </section>

      {/* EXPERTISE — dark */}
      <section className="section-night">
        <div className="mx-auto w-full max-w-5xl px-4 py-20 md:px-6 md:py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <span className="eyebrow">Expertise</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                Senior craft, shipped quickly.
              </h2>
              <p className="mt-4 leading-relaxed text-slate-400">
                Our team includes product-focused engineers, UI/UX designers,
                QA specialists, and solution architects with deep experience
                across modern web, mobile, cloud, and AI integrations.
              </p>
            </div>
            <div className="md:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {expertise.map((item) => (
                  <li
                    key={item}
                    className="card-night flex items-center gap-3 p-4"
                  >
                    <span className="grid h-7 w-7 place-items-center rounded-full bg-[#ffaa17]/15 text-[#ffaa17]">
                      <svg
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                        className="h-3.5 w-3.5"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    <span className="text-sm text-slate-200">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* WHY DIFFERENT */}
      <section className="bg-white">
        <div className="mx-auto w-full max-w-5xl px-4 py-20 md:px-6 md:py-24">
          <div className="max-w-2xl">
            <span className="eyebrow-light">Why we&apos;re different</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
              The principles behind every project we ship.
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {values.map((value, idx) => (
              <article key={value.title} className="card-light p-6">
                <span className="num-badge">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[--color-night]">
                  {value.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {value.desc}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-night">
        <div className="mx-auto flex w-full max-w-5xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
          <div className="max-w-xl">
            <span className="eyebrow">Let&apos;s collaborate</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              Ready to ship your next product
              <span className="text-gold-gradient"> with us</span>?
            </h2>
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
