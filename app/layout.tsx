import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import Header from "./_components/Header";

export const metadata: Metadata = {
  title: "XubrTech | Premium Software Development Partner",
  description:
    "XubrTech engineers premium web, mobile, AI, and custom software for ambitious startups and growing businesses worldwide.",
};

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white text-[--color-night]">
        <Header />

        {children}

        <footer className="bg-[#0b1224] text-slate-300">
          <div className="mx-auto w-full max-w-6xl px-4 py-14 md:px-6">
            <div className="grid gap-10 md:grid-cols-12">
              <div className="md:col-span-5">
                <Link
                  href="/"
                  className="flex items-center gap-2 text-xl font-semibold text-white"
                >
                  <span className="grid h-9 w-9 place-items-center rounded-lg bg-linear-to-br from-[#ffc14d] to-[#ffaa17] text-[#0f172a] shadow-[0_6px_16px_-6px_rgba(255,170,23,0.7)]">
                    <span className="font-bold">X</span>
                  </span>
                  <span>
                    Xubr<span className="text-[#ffaa17]">Tech</span>
                  </span>
                </Link>
                <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-400">
                  Premium software engineering for founders and growing teams.
                  We design, build, and scale products that deliver measurable
                  business impact.
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
                  <span className="text-xs uppercase tracking-[0.18em] text-slate-400">
                    Available for new projects
                  </span>
                </div>
              </div>

              <div className="md:col-span-3">
                <p className="text-xs uppercase tracking-[0.18em] text-[#ffaa17]">
                  Navigate
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  {navLinks.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="text-slate-300 transition hover:text-white"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="md:col-span-4">
                <p className="text-xs uppercase tracking-[0.18em] text-[#ffaa17]">
                  Contact
                </p>
                <ul className="mt-4 space-y-3 text-sm">
                  <li>
                    <a
                      href="mailto:hello@xubrtech.com"
                      className="text-slate-300 transition hover:text-white"
                    >
                      hello@xubrtech.com
                    </a>
                  </li>
                  <li>
                    <a
                      href="tel:+15559324470"
                      className="text-slate-300 transition hover:text-white"
                    >
                      +1 (555) 932-4470
                    </a>
                  </li>
                  <li className="text-slate-400">
                    Global delivery — remote-first
                  </li>
                </ul>
              </div>
            </div>

            <div className="divider-gold mt-12" />

            <div className="mt-6 flex flex-col gap-3 text-xs text-slate-500 md:flex-row md:items-center md:justify-between">
              <p>© {new Date().getFullYear()} XubrTech. All rights reserved.</p>
              <p>Crafted with intent — built for scale.</p>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
