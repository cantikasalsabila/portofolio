import Image from "next/image";
import { site } from "@/data/site";
import { BadgeCheckIcon } from "./Icons";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-16">
      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
        {/* Teks */}
        <div className="animate-fade-up order-2 lg:order-1">
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-50 px-3 py-1.5 text-xs font-medium text-brand-600">
            <BadgeCheckIcon width={14} height={14} />
            {site.availability}
          </span>

          <h1 className="mt-6 text-4xl font-extrabold leading-[1.1] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.4rem]">
            {site.headline[0]}
            <br />
            {site.headline[1]}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            {site.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#proyek"
              className="inline-flex items-center justify-center rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
            >
              Lihat Proyek Unggulan
            </a>
            <a
              href="#kontak"
              className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 transition-colors hover:border-brand-600 hover:text-brand-600"
            >
              Hubungi Saya
            </a>
          </div>
        </div>

        {/* Foto + statistik */}
        <div
          className="animate-fade-up order-1 mx-auto w-full max-w-xs lg:order-2 lg:ml-auto lg:mr-0 lg:max-w-sm"
          style={{ animationDelay: "120ms" }}
        >
          <div className="rounded-3xl border border-slate-200 bg-white p-2.5 shadow-sm">
            <Image
              src="/foto-profile.jpeg"
              alt={`Foto profil ${site.name}`}
              width={800}
              height={800}
              priority
              className="aspect-square w-full rounded-2xl object-cover object-top"
            />
          </div>

          <div className="mt-3 grid grid-cols-2 gap-3">
            {site.stats.map((s) => (
              <div
                key={s.label}
                className="rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3.5"
              >
                <p className="text-sm font-semibold text-slate-900 sm:text-base">
                  {s.value}
                </p>
                <p className="mt-0.5 text-xs text-slate-500">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}