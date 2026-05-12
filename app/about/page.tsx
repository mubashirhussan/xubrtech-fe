import type { Metadata } from "next";
import Link from "next/link";

import { getAboutPage } from "@/sanity/about";

export async function generateMetadata(): Promise<Metadata> {
  const about = await getAboutPage();
  if (!about) {
    return { title: "About | XubrTech" };
  }
  return {
    title: `About | XubrTech`,
    description: about.heroDescription.slice(0, 160),
  };
}

function HeadlineWithHighlight({
  headline,
  highlight,
}: {
  headline: string;
  highlight?: string | null;
}) {
  const h = highlight?.trim();
  if (!h) {
    return <>{headline}</>;
  }
  let idx = headline.indexOf(h);
  if (idx === -1) {
    const lower = headline.toLowerCase();
    const hl = h.toLowerCase();
    idx = lower.indexOf(hl);
    if (idx === -1) {
      return <>{headline}</>;
    }
  }
  const len = h.length;
  const before = headline.slice(0, idx);
  const match = headline.slice(idx, idx + len);
  const after = headline.slice(idx + len);
  return (
    <>
      {before}
      <span className="text-gold-gradient">{match}</span>
      {after}
    </>
  );
}

export default async function AboutPage() {
  const about = await getAboutPage();

  if (!about) {
    return (
      <main className="flex-1 bg-white text-slate-900">
        <section className="hero-night">
          <div className="mx-auto w-full max-w-5xl px-4 py-24 md:px-6 md:py-28">
            <p className="text-slate-300">
              About page content is not set up yet. Add an <strong className="text-white">aboutPage</strong>{" "}
              document in Sanity Studio.
            </p>
          </div>
        </section>
      </main>
    );
  }

  return (
    <main className="flex-1 bg-white text-slate-900">
      {/* HERO */}
      <section className="hero-night">
        <div className="mx-auto w-full max-w-5xl px-4 py-24 md:px-6 md:py-28">
          <div className="max-w-3xl fade-up">
            <span className="eyebrow">{about.heroBadge}</span>
            <h1 className="mt-5 text-4xl font-semibold leading-[1.05] tracking-tight text-white md:text-6xl">
              <HeadlineWithHighlight
                headline={about.heroHeadline}
                highlight={about.heroHeadlineHighlight}
              />
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 md:text-lg">
              {about.heroDescription}
            </p>
          </div>
        </div>
      </section>

      {/* MISSION + VISION */}
      <section className="bg-[--color-mist]">
        <div className="mx-auto grid w-full max-w-5xl gap-6 px-4 py-20 md:grid-cols-2 md:px-6 md:py-24">
          <article className="card-light p-7">
            <span className="eyebrow-light">{about.missionTag}</span>
            <h2 className="mt-4 text-2xl font-semibold text-[--color-night]">{about.missionTitle}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{about.missionDescription}</p>
          </article>
          <article className="card-light p-7">
            <span className="eyebrow-light">{about.visionTag}</span>
            <h2 className="mt-4 text-2xl font-semibold text-[--color-night]">{about.visionTitle}</h2>
            <p className="mt-3 leading-relaxed text-slate-600">{about.visionDescription}</p>
          </article>
        </div>
      </section>

      {/* EXPERTISE — dark */}
      <section className="section-night">
        <div className="mx-auto w-full max-w-5xl px-4 py-20 md:px-6 md:py-24">
          <div className="grid gap-12 md:grid-cols-12">
            <div className="md:col-span-5">
              <span className="eyebrow">{about.expertiseBadge}</span>
              <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white md:text-4xl">
                {about.expertiseHeadline}
              </h2>
              <p className="mt-4 leading-relaxed text-slate-400">{about.expertiseDescription}</p>
            </div>
            <div className="md:col-span-7">
              <ul className="grid gap-3 sm:grid-cols-2">
                {(about.expertiseItems ?? []).map((item) => (
                  <li key={item} className="card-night flex items-center gap-3 p-4">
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
            <span className="eyebrow-light">{about.principlesBadge}</span>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[--color-night] md:text-4xl">
              {about.principlesHeadline}
            </h2>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {(about.principles ?? []).map((value) => (
              <article key={value._key ?? `${value.order}-${value.title}`} className="card-light p-6">
                <span className="num-badge">{String(value.order).padStart(2, "0")}</span>
                <h3 className="mt-5 text-lg font-semibold text-[--color-night]">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{value.description}</p>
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
