import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "XubrTech | Modern Software Development Company",
  description:
    "XubrTech builds web, mobile, AI, and custom software solutions for startups and growing businesses worldwide.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full flex flex-col bg-white">
        <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/85 backdrop-blur-xl">
          <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-6">
            <Link href="/" className="text-lg font-semibold tracking-tight text-slate-900">
              XubrTech
            </Link>
            <nav className="hidden items-center gap-6 text-sm text-slate-600 md:flex">
              <Link href="/about" className="transition hover:text-indigo-700">
                About
              </Link>
              <Link href="/services" className="transition hover:text-indigo-700">
                Services
              </Link>
              <Link href="/portfolio" className="transition hover:text-indigo-700">
                Portfolio
              </Link>
              <Link href="/contact" className="transition hover:text-indigo-700">
                Contact
              </Link>
            </nav>
            <Link
              href="/contact"
              className="rounded-full bg-gradient-to-r from-indigo-600 to-teal-500 px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90"
            >
              Book Call
            </Link>
          </div>
        </header>
        {children}
        <footer className="border-t border-slate-200 bg-white">
          <div className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-4 py-8 text-sm text-slate-500 md:px-6 md:flex-row md:items-center md:justify-between">
            <p>© {new Date().getFullYear()} XubrTech. All rights reserved.</p>
            <p>Global software partner for startups and SMBs.</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
