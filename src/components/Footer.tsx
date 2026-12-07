import { site } from "@/data/site";

export default function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-xs text-slate-500 sm:flex-row sm:px-8">
        <p>
          © 2026 {site.name} · Mahasiswa Sistem Informasi Bisnis
        </p>
        <div className="flex flex-wrap items-center gap-5">
          {site.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="transition-colors hover:text-brand-600"
            >
              {item.label}
            </a>
          ))}
          <a href="#" className="font-semibold text-slate-700 hover:text-brand-600">
            Ke atas ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
