"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

const navLinks = [
  { href: "/about", label: "About" },
  { href: "/services", label: "Services" },
  { href: "/portfolio", label: "Portfolio" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  // Close menu when route changes
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Lock body scroll while drawer is open
  useEffect(() => {
    if (open) {
      const previous = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      return () => {
        document.body.style.overflow = previous;
      };
    }
  }, [open]);

  // Close on Escape
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) =>
    pathname === href || (href !== "/" && pathname?.startsWith(href));

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-[#0f172a]/85 backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-4 py-4 md:px-6">
        <Link
          href="/"
          className="flex items-center gap-2 text-lg font-semibold tracking-tight text-white"
          onClick={() => setOpen(false)}
        >
          <span className="grid h-8 w-8 place-items-center rounded-lg bg-gradient-to-br from-[#ffc14d] to-[#ffaa17] text-[#0f172a] shadow-[0_6px_16px_-6px_rgba(255,170,23,0.7)]">
            <span className="text-sm font-bold">X</span>
          </span>
          <span>
            Xubr<span className="text-[#ffaa17]">Tech</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden items-center gap-8 text-sm text-slate-300 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`group relative transition hover:text-white ${
                isActive(link.href) ? "text-white" : ""
              }`}
            >
              <span>{link.label}</span>
              <span
                className={`absolute -bottom-1.5 left-0 h-0.5 bg-[#ffaa17] transition-all duration-300 ${
                  isActive(link.href) ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {/* Desktop CTA */}
          <Link
            href="/contact"
            className="btn-gold hidden !py-2 !px-4 text-sm md:inline-flex"
          >
            Book Call
          </Link>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="relative grid h-10 w-10 place-items-center rounded-lg border border-white/10 bg-white/5 text-white transition hover:border-[#ffaa17]/50 hover:bg-white/10 md:hidden"
          >
            <span className="sr-only">Toggle menu</span>
            <span className="relative block h-4 w-5">
              <span
                className={`absolute left-0 top-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "translate-y-[7px] rotate-45" : ""
                }`}
              />
              <span
                className={`absolute left-0 top-[7px] h-0.5 w-5 bg-current transition-all duration-200 ${
                  open ? "opacity-0" : "opacity-100"
                }`}
              />
              <span
                className={`absolute bottom-0 left-0 h-0.5 w-5 bg-current transition-all duration-300 ${
                  open ? "-translate-y-[7px] -rotate-45" : ""
                }`}
              />
            </span>
          </button>
        </div>
      </div>

      {/* Mobile drawer */}
      <div
        id="mobile-menu"
        className={`md:hidden ${open ? "pointer-events-auto" : "pointer-events-none"}`}
        aria-hidden={!open}
      >
        {/* Backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`fixed inset-0 top-[65px] z-40 bg-[#0b1224]/70 backdrop-blur-sm transition-opacity duration-300 ${
            open ? "opacity-100" : "opacity-0"
          }`}
        />

        {/* Panel */}
        <div
          className={`fixed inset-x-0 top-[65px] z-50 origin-top overflow-hidden border-b border-white/10 bg-[#0b1224] shadow-[0_24px_60px_-20px_rgba(0,0,0,0.6)] transition-all duration-300 ease-out ${
            open
              ? "translate-y-0 opacity-100"
              : "-translate-y-4 opacity-0"
          }`}
        >
          <nav className="mx-auto w-full max-w-6xl px-4 py-6">
            <ul className="flex flex-col">
              {navLinks.map((link, idx) => (
                <li
                  key={link.href}
                  className="border-b border-white/5 last:border-b-0"
                  style={{
                    transitionDelay: open ? `${80 + idx * 50}ms` : "0ms",
                  }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className={`group flex items-center justify-between py-4 text-lg font-medium transition ${
                      isActive(link.href)
                        ? "text-[#ffaa17]"
                        : "text-slate-200 hover:text-white"
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <span
                        className={`h-1.5 w-1.5 rounded-full transition-all ${
                          isActive(link.href)
                            ? "bg-[#ffaa17] shadow-[0_0_0_4px_rgba(255,170,23,0.18)]"
                            : "bg-white/20 group-hover:bg-[#ffaa17]"
                        }`}
                      />
                      {link.label}
                    </span>
                    <span
                      aria-hidden
                      className="text-slate-500 transition-all group-hover:translate-x-1 group-hover:text-[#ffaa17]"
                    >
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>

            <div className="mt-6 space-y-3">
              <Link
                href="/contact"
                onClick={() => setOpen(false)}
                className="btn-gold w-full"
              >
                Book a Call
                <span aria-hidden>→</span>
              </Link>

              <div className="flex items-center justify-center gap-3 pt-3 text-xs text-slate-400">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_0_4px_rgba(16,185,129,0.18)]" />
                <span className="uppercase tracking-[0.18em]">
                  Available for new projects
                </span>
              </div>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
