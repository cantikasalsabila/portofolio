import { site } from "@/data/site";
import { ArrowRightIcon, AwardIcon, BadgeCheckIcon } from "./Icons";
import HeroProfileCard from "./HeroProfileCard";

export default function Hero({
  initialPhotoUrl = null,
}: {
  initialPhotoUrl?: string | null;
}) {
  return (
    <section className="relative overflow-hidden">
      {/* Subtle atmospheric radial gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_65%_50%_at_80%_15%,rgba(200,23,93,0.07),transparent),radial-gradient(ellipse_50%_40%_at_10%_80%,rgba(241,245,249,0.9),transparent)]"
      />

      <div className="mx-auto max-w-6xl px-5 pb-16 pt-10 sm:px-8 md:pb-24 md:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-12">
          {/* Teks */}
          <div className="animate-fade-up order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50/90 px-3.5 py-1.5 text-xs font-medium text-brand-600 shadow-xs">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-600 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-600" />
              </span>
              <BadgeCheckIcon width={14} height={14} />
              {site.availability}
            </span>

            <h1 className="mt-6 text-4xl font-extrabold leading-[1.08] tracking-tight text-slate-900 sm:text-5xl lg:text-[3.35rem]">
              {site.headline[0]}
              <br />
              {site.headline[1]}
              <br />
              <span className="bg-gradient-to-r from-brand-600 to-rose-500 bg-clip-text text-transparent">
                {site.headline[2]}
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              {site.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#proyek"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-brand-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm shadow-brand-600/20 transition-all hover:-translate-y-0.5 hover:bg-brand-700 hover:shadow-md"
              >
                Lihat Proyek Unggulan
                <ArrowRightIcon width={16} height={16} />
              </a>
              <a
                href="#sertifikat"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-800 transition-colors hover:border-brand-600 hover:text-brand-600"
              >
                <AwardIcon width={16} height={16} className="text-brand-600" />
                Sertifikat
              </a>
              <a
                href="#kontak"
                className="inline-flex items-center justify-center rounded-full px-4 py-3.5 text-sm font-semibold text-slate-600 transition-colors hover:text-brand-600"
              >
                Hubungi Saya
              </a>
            </div>
          </div>

          {/* Foto kompak & elegan */}
          <div
            className="animate-fade-up order-1 lg:order-2"
            style={{ animationDelay: "120ms" }}
          >
            <HeroProfileCard initialPhotoUrl={initialPhotoUrl} />
          </div>
        </div>
      </div>
    </section>
  );
}
