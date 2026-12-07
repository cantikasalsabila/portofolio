import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";

const steps = [
  { step: "01", label: "Pemetaan Alur Kerja" },
  { step: "02", label: "Desain Basis Data" },
  { step: "03", label: "Implementasi Web" },
];

export default function About() {
  const { about } = site;

  return (
    <section id="tentang" className="border-y border-slate-200/80 bg-slate-50/70">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 sm:px-8 md:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
        <div>
          <SectionHeading eyebrow="Tentang Saya" title={about.heading} />

          <div className="mt-6 flex flex-wrap gap-2">
            {steps.map((s) => (
              <span
                key={s.step}
                className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 shadow-2xs"
              >
                <span className="font-bold text-brand-600">{s.step}</span>
                {s.label}
              </span>
            ))}
          </div>
        </div>

        <div>
          <p className="text-base leading-relaxed text-slate-600 sm:text-lg">
            {about.body}
          </p>

          <dl className="mt-8 grid gap-3 sm:grid-cols-3">
            {about.info.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-colors hover:border-brand-200"
              >
                <dt className="text-xs font-medium text-slate-500">
                  {item.label}
                </dt>
                <dd className="mt-1.5 text-sm font-semibold text-slate-900">
                  {item.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
