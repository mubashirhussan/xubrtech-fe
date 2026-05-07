import Link from "next/link";

const portfolioProjects = [
  {
    name: "FlowDesk CRM Platform",
    problem:
      "A startup was managing leads manually in spreadsheets, causing delayed follow-ups and lost opportunities.",
    solution:
      "XubrTech built a multi-tenant CRM with sales pipelines, task automation, and role-based dashboards.",
    result:
      "Lead response time improved by 48%, and monthly conversions increased by 31% in 3 months.",
  },
  {
    name: "MediBridge Telehealth App",
    problem:
      "A healthcare provider needed a secure mobile app for appointment booking and remote consultations.",
    solution:
      "We delivered a cross-platform app with video calls, e-prescriptions, and integrated patient records.",
    result:
      "The provider onboarded 12,000 users in the first 90 days and reduced no-shows by 27%.",
  },
  {
    name: "CartPilot AI Assistant",
    problem:
      "An ecommerce business struggled with high support volume and inconsistent customer responses.",
    solution:
      "We implemented an AI support assistant integrated with product data, FAQs, and ticketing workflows.",
    result:
      "Support ticket load dropped by 42%, and customer satisfaction scores rose from 3.8 to 4.6.",
  },
];

export default function PortfolioPage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-teal-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Portfolio</h1>
          <p className="mt-4 max-w-3xl text-slate-600 md:text-lg">
            Selected project snapshots that show how we solve practical challenges and
            deliver measurable results.
          </p>
        </div>
      </section>

      <section className="mx-auto grid w-full max-w-6xl gap-6 px-4 py-14 md:px-6">
        {portfolioProjects.map((project) => (
          <article key={project.name} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">{project.name}</h2>
            <p className="mt-4">
              <span className="font-semibold text-indigo-700">Problem:</span>{" "}
              <span className="text-slate-600">{project.problem}</span>
            </p>
            <p className="mt-3">
              <span className="font-semibold text-indigo-700">Solution:</span>{" "}
              <span className="text-slate-600">{project.solution}</span>
            </p>
            <p className="mt-3">
              <span className="font-semibold text-indigo-700">Result:</span>{" "}
              <span className="text-slate-700">{project.result}</span>
            </p>
          </article>
        ))}
      </section>

      <section className="border-t border-slate-200 bg-gradient-to-r from-indigo-50 to-teal-50">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 py-12 md:flex-row md:items-center md:justify-between md:px-6">
          <div>
            <h2 className="text-2xl font-semibold">Want similar results for your business?</h2>
            <p className="mt-2 text-slate-600">
              Let&apos;s map your challenge to a technical strategy and execution plan.
            </p>
          </div>
          <Link
            href="/contact"
            className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-6 py-3 font-semibold text-white transition hover:opacity-90"
          >
            Schedule a Discovery Call
          </Link>
        </div>
      </section>
    </main>
  );
}
