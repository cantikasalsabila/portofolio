"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";
import { CloseIcon, DownloadIcon, MenuIcon } from "./Icons";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-40 border-b bg-white/80 backdrop-blur-md transition-all ${
        scrolled ? "border-slate-200/90 shadow-xs" : "border-transparent"
      }`}
    >
      <nav
        className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8"
        aria-label="Navigasi utama"
      >
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-bold tracking-tight text-slate-900"
        >
          <span className="h-2.5 w-2.5 rounded-full bg-brand-600 transition-transform group-hover:scale-125" />
          {site.shortName}
        </a>

        {/* Desktop */}
        <ul className="hidden items-center gap-7 md:flex">
          {site.nav.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="relative py-1 text-sm font-medium text-slate-600 transition-colors hover:text-brand-600"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={site.cvUrl}
          download
          className="hidden items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-4 py-2 text-sm font-semibold text-brand-600 transition-all hover:border-brand-200 hover:bg-brand-100 md:inline-flex"
        >
          <DownloadIcon width={15} height={15} />
          Unduh CV
        </a>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen((v) => !v)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Tutup menu" : "Buka menu"}
          className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-800 md:hidden"
        >
          {open ? <CloseIcon /> : <MenuIcon />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div
          id="mobile-menu"
          className="border-t border-slate-200 bg-white px-5 pb-5 pt-2 md:hidden"
        >
          <ul className="flex flex-col">
            {site.nav.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block border-b border-slate-100 py-3 text-base font-medium text-slate-700"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a
            href={site.cvUrl}
            download
            className="mt-4 flex items-center justify-center gap-2 rounded-full bg-brand-600 px-5 py-3 text-sm font-semibold text-white"
          >
            <DownloadIcon width={16} height={16} />
            Unduh CV
          </a>
        </div>
      )}
    </header>
  );
}
