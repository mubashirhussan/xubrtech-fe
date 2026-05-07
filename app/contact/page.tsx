export default function ContactPage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-teal-50">
        <div className="mx-auto w-full max-w-5xl px-4 py-16 md:px-6 md:py-20">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Contact XubrTech</h1>
          <p className="mt-4 max-w-3xl text-slate-600 md:text-lg">
            Share your project goals and challenges. We will reply with a practical proposal
            and clear next steps.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-5xl gap-8 px-4 py-14 md:grid-cols-2 md:px-6">
        <form className="space-y-4 rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <div>
            <label htmlFor="name" className="mb-2 block text-sm text-slate-600">
              Full Name
            </label>
            <input
              id="name"
              type="text"
              placeholder="John Smith"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block text-sm text-slate-600">
              Email Address
            </label>
            <input
              id="email"
              type="email"
              placeholder="you@company.com"
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block text-sm text-slate-600">
              Project Details
            </label>
            <textarea
              id="message"
              rows={5}
              placeholder="Tell us what you want to build, your timeline, and key goals."
              className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 outline-none transition focus:border-indigo-500"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Get Free Consultation
          </button>
        </form>

        <div className="space-y-6 rounded-xl border border-slate-200 bg-[#f8faff] p-6">
          <div>
            <p className="text-sm uppercase tracking-wide text-indigo-700">Email</p>
            <p className="mt-1 text-lg font-semibold">hello@xubrtech.com</p>
          </div>
          <div>
            <p className="text-sm uppercase tracking-wide text-indigo-700">Phone</p>
            <p className="mt-1 text-lg font-semibold">+1 (555) 932-4470</p>
          </div>
          <div>
            <h2 className="text-2xl font-semibold">Let&apos;s build something impactful</h2>
            <p className="mt-2 text-slate-600">
              Whether you are validating an idea or scaling an existing platform, XubrTech
              helps you move faster with less risk.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
