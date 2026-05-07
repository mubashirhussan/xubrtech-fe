export default function ContactPage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* HERO */}
      <section className="hero-night">
        <div className="mx-auto w-full max-w-5xl px-4 py-24 md:px-6 md:py-28">
          <div className="max-w-3xl fade-up">
            <span className="eyebrow">Get in touch</span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              Tell us your{" "}
              <span className="text-gold-gradient">vision</span> — we&apos;ll bring it to life.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              Share your project goals and challenges. We will reply within 24
              hours with a practical proposal and clear next steps.
            </p>
          </div>
        </div>
      </section>

      {/* FORM + INFO */}
      <section className="bg-[--color-mist]">
        <div className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-20 md:grid-cols-12 md:px-6 md:py-24">
          {/* FORM */}
          <form className="card-light space-y-5 p-7 md:col-span-7 md:p-8">
            <div>
              <span className="eyebrow-light">Project brief</span>
              <h2 className="mt-3 text-2xl font-semibold text-[--color-night]">
                Start your free consultation
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500"
                >
                  Full Name
                </label>
                <input
                  id="name"
                  type="text"
                  placeholder="John Smith"
                  className="input-premium"
                />
              </div>
              <div>
                <label
                  htmlFor="company"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500"
                >
                  Company
                </label>
                <input
                  id="company"
                  type="text"
                  placeholder="Acme Inc."
                  className="input-premium"
                />
              </div>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500"
                >
                  Email
                </label>
                <input
                  id="email"
                  type="email"
                  placeholder="you@company.com"
                  className="input-premium"
                />
              </div>
              <div>
                <label
                  htmlFor="budget"
                  className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500"
                >
                  Budget Range
                </label>
                <select id="budget" className="input-premium">
                  <option>Under $10K</option>
                  <option>$10K – $25K</option>
                  <option>$25K – $75K</option>
                  <option>$75K+</option>
                </select>
              </div>
            </div>

            <div>
              <label
                htmlFor="message"
                className="mb-2 block text-xs font-semibold uppercase tracking-[0.14em] text-slate-500"
              >
                Project Details
              </label>
              <textarea
                id="message"
                rows={5}
                placeholder="Tell us what you want to build, your timeline, and key goals."
                className="input-premium resize-none"
              />
            </div>

            <button type="submit" className="btn-gold w-full">
              Get Free Consultation
              <span aria-hidden>→</span>
            </button>

            <p className="text-xs text-slate-500">
              By submitting, you agree to our terms. We respond within 24 hours.
            </p>
          </form>

          {/* INFO */}
          <aside className="space-y-5 md:col-span-5">
            <div className="card-light p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c97f0a]">
                Email
              </p>
              <a
                href="mailto:hello@xubrtech.com"
                className="mt-2 block text-lg font-semibold text-[--color-night] transition hover:text-[#c97f0a]"
              >
                hello@xubrtech.com
              </a>
            </div>

            <div className="card-light p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c97f0a]">
                Phone
              </p>
              <a
                href="tel:+15559324470"
                className="mt-2 block text-lg font-semibold text-[--color-night] transition hover:text-[#c97f0a]"
              >
                +1 (555) 932-4470
              </a>
            </div>

            <div className="card-light p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c97f0a]">
                Availability
              </p>
              <div className="mt-3 flex items-center gap-3">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
                <span className="text-sm font-semibold text-[--color-night]">
                  Accepting select projects
                </span>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Whether you&apos;re validating an idea or scaling an existing
                platform, we help you move faster — with less risk.
              </p>
            </div>

            <div className="rounded-2xl border border-[#ffaa17]/30 bg-gradient-to-br from-[#fff7e6] to-white p-6">
              <p className="text-xs uppercase tracking-[0.14em] text-[#c97f0a]">
                Response time
              </p>
              <p className="mt-2 text-2xl font-semibold text-[--color-night]">
                <span className="text-gold-gradient">Under 24 hours</span>
              </p>
              <p className="mt-2 text-sm text-slate-600">
                Every inquiry is reviewed by a senior team member.
              </p>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
