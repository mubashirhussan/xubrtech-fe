export default function AboutPage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-teal-50">
        <div className="mx-auto w-full max-w-5xl px-4 py-16 md:px-6 md:py-20">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">About XubrTech</h1>
          <p className="mt-4 max-w-3xl text-slate-600 md:text-lg">
            We started XubrTech to help founders and businesses launch software products
            without the stress of hiring and managing a full engineering team from day one.
            Today, we partner with clients globally to design, build, and scale digital
            solutions that create measurable business impact.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-14 md:grid-cols-2 md:px-6">
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">Our mission</h2>
          <p className="mt-3 text-slate-600">
            Make world-class software development accessible to startups and small-to-medium
            businesses through transparent collaboration, technical excellence, and practical
            product thinking.
          </p>
        </article>
        <article className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <h2 className="text-2xl font-semibold">Our vision</h2>
          <p className="mt-3 text-slate-600">
            Become the most trusted global technology partner for ambitious companies that
            want to innovate quickly and scale sustainably.
          </p>
        </article>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 pb-14 md:px-6">
        <div className="rounded-xl border border-slate-200 bg-[#f8faff] p-6">
          <h2 className="text-2xl font-semibold">Team expertise</h2>
          <p className="mt-3 text-slate-600">
            Our team includes product-focused engineers, UI/UX designers, QA specialists,
            and solution architects with strong experience across React, Next.js, .NET,
            mobile app development, cloud infrastructure, and AI integrations.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-5xl px-4 pb-16 md:px-6">
        <h2 className="text-2xl font-semibold">Why we are different</h2>
        <div className="mt-5 grid gap-4 md:grid-cols-2">
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-semibold">Business-first development</p>
            <p className="mt-2 text-sm text-slate-600">
              We align every feature with ROI, user value, and long-term product goals.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-semibold">Clear communication</p>
            <p className="mt-2 text-sm text-slate-600">
              Weekly updates, transparent milestones, and plain-English explanations for
              non-technical founders.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-semibold">Built for scale</p>
            <p className="mt-2 text-sm text-slate-600">
              We design robust architecture from the start so your product grows without
              expensive rewrites.
            </p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="font-semibold">Reliable partnership</p>
            <p className="mt-2 text-sm text-slate-600">
              Clients choose us for long-term collaboration, not just one-off development.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
