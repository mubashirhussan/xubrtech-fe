import Link from "next/link";

const serviceData = [
  {
    title: "Web Development",
    description:
      "Fast, secure, and conversion-focused web platforms tailored to your business model and customer journey.",
    benefits:
      "Launch faster, improve customer experience, and scale confidently with modern architecture.",
    tech: "React · Next.js · .NET · Tailwind CSS · PostgreSQL · Azure · Vercel",
  },
  {
    title: "Mobile App Development",
    description:
      "Intuitive cross-platform mobile apps that deliver smooth performance across iOS and Android with native-feeling UX.",
    benefits:
      "Reach more users, increase engagement, and streamline customer journeys on mobile.",
    tech: "React Native · Flutter · Firebase · Node.js · .NET APIs",
  },
  {
    title: "AI / ML Solutions",
    description:
      "From intelligent assistants to predictive analytics, we integrate AI features that solve real business problems.",
    benefits:
      "Automate repetitive work, make smarter decisions, and create next-generation product experiences.",
    tech: "Python · OpenAI · Vector DBs · LangChain · ML pipelines",
  },
  {
    title: "Custom Software Development",
    description:
      "Tailor-made systems that fit your workflows, operations, and growth plans — built to evolve with your business.",
    benefits:
      "Eliminate process bottlenecks, centralize data, and improve team productivity.",
    tech: ".NET · Next.js · React · SQL Server · Cloud-native microservices",
  },
  {
    title: "API Development & Integration",
    description:
      "Reliable APIs and connections between your tools, products, and third-party platforms — all in one ecosystem.",
    benefits:
      "Improve interoperability, reduce manual data transfer, and speed up product expansion.",
    tech: "REST · GraphQL · OAuth2 · Webhook systems · API gateways",
  },
];

const process = [
  {
    step: "01",
    title: "Discover",
    desc: "We map your goals, users, and constraints into a clear product brief.",
  },
  {
    step: "02",
    title: "Design",
    desc: "UX flows, system architecture, and a development plan you can trust.",
  },
  {
    step: "03",
    title: "Build",
    desc: "Senior engineers ship in weekly cycles with live demos and feedback.",
  },
  {
    step: "04",
    title: "Scale",
    desc: "Performance, security, and infrastructure tuned for long-term growth.",
  },
];

export default function ServicesPage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* HERO */}
      <section className="hero-night">
        <div className="mx-auto w-full max-w-6xl px-4 py-24 md:px-6 md:py-28">
          <div className="max-w-3xl fade-up">
            <span className="eyebrow">Our services</span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              From{" "}
              <span className="text-gold-gradient">idea</span> to{" "}
              <span className="text-gold-gradient">scale</span> — engineered end-to-end.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              End-to-end software services that help startups and businesses
              move from concept to execution with speed, clarity, and
              confidence.
            </p>
          </div>
        </div>
      </section>

      {/* SERVICES LIST */}
      <section className="bg-[--color-mist]">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="grid gap-6">
            {serviceData.map((service, idx) => (
              <article
                key={service.title}
                className="card-light grid gap-6 p-7 md:grid-cols-12 md:p-8"
              >
                <div className="md:col-span-4">
                  <span className="num-badge">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h2 className="mt-5 text-2xl font-semibold text-[--color-night]">
                    {service.title}
                  </h2>
                </div>

                <div className="md:col-span-8 space-y-4">
                  <p className="leading-relaxed text-slate-600">
                    {service.description}
                  </p>

                  <div className="rounded-xl border border-[#ffaa17]/25 bg-[#fff7e6]/60 p-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-[#c97f0a]">
                      Business benefits
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-700">
                      {service.benefits}
                    </p>
                  </div>

                  <div>
                    <p className="text-xs font-semibold uppercase tracking-[0.14em] text-slate-500">
                      Technologies
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {service.tech}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS — dark */}
      <section className="section-night">
        <div className="mx-auto w-full max-w-6xl px-4 py-20 md:px-6 md:py-24">
          <div className="text-center">
            <span className="eyebrow">How we work</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
              A proven process — tuned for momentum.
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-slate-400">
              Predictable delivery, clear milestones, and zero surprises.
            </p>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-4">
            {process.map((item) => (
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

      {/* CTA */}
      <section className="bg-white">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-start gap-8 px-4 py-20 md:flex-row md:items-center md:justify-between md:px-6 md:py-24">
          <div className="max-w-xl">
            <span className="eyebrow-light">Get started</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
              Have a project in mind? Let&apos;s scope it together.
            </h2>
            <p className="mt-3 text-slate-600">
              Free 30-minute discovery call — no commitment, just clarity.
            </p>
          </div>
          <Link href="/contact" className="btn-gold">
            Book a Discovery Call
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
