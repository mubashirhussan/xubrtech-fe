const serviceData = [
  {
    title: "Web Development",
    description:
      "We create fast, secure, and conversion-focused web platforms tailored to your business model.",
    benefits:
      "Launch faster, improve customer experience, and scale confidently with modern architecture.",
    tech: "React, Next.js, .NET, Tailwind CSS, PostgreSQL, Azure, Vercel",
  },
  {
    title: "Mobile App Development",
    description:
      "We design and develop intuitive mobile apps that deliver smooth performance across iOS and Android.",
    benefits:
      "Reach more users, increase engagement, and streamline your customer journeys on mobile.",
    tech: "React Native, Flutter, Firebase, Node.js, .NET APIs",
  },
  {
    title: "AI/ML Solutions",
    description:
      "From intelligent assistants to predictive analytics, we integrate AI features that solve real business problems.",
    benefits:
      "Automate repetitive work, make better decisions, and create smarter product experiences.",
    tech: "Python, OpenAI APIs, vector databases, LangChain, ML pipelines",
  },
  {
    title: "Custom Software Development",
    description:
      "We build tailor-made systems that fit your workflows, operations, and growth plans.",
    benefits:
      "Eliminate process bottlenecks, centralize data, and improve team productivity.",
    tech: ".NET, Next.js, React, SQL Server, cloud-native microservices",
  },
  {
    title: "API Development & Integration",
    description:
      "We design reliable APIs and connect your tools, products, and third-party platforms into one ecosystem.",
    benefits:
      "Improve interoperability, reduce manual data transfer, and speed up product expansion.",
    tech: "REST, GraphQL, OAuth2, webhook systems, API gateways",
  },
];

export default function ServicesPage() {
  return (
    <main className="flex-1 bg-white text-slate-900">
      <section className="border-b border-slate-200 bg-gradient-to-r from-indigo-50 to-teal-50">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 md:px-6 md:py-20">
          <h1 className="text-4xl font-semibold tracking-tight md:text-5xl">Our Services</h1>
          <p className="mt-4 max-w-3xl text-slate-600 md:text-lg">
            End-to-end software services to help startups and businesses move from idea to
            execution with speed and confidence.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl space-y-6 px-4 py-14 md:px-6">
        {serviceData.map((service) => (
          <article key={service.title} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
            <h2 className="text-2xl font-semibold">{service.title}</h2>
            <p className="mt-3 text-slate-600">{service.description}</p>
            <p className="mt-3">
              <span className="font-semibold text-indigo-700">Benefits:</span>{" "}
              <span className="text-slate-600">{service.benefits}</span>
            </p>
            <p className="mt-2">
              <span className="font-semibold text-indigo-700">Technologies:</span>{" "}
              <span className="text-slate-600">{service.tech}</span>
            </p>
          </article>
        ))}
      </section>
    </main>
  );
}
