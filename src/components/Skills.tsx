import { site } from "@/data/site";
import type { SkillIcon } from "@/types";
import SectionHeading from "./SectionHeading";
import { LayoutIcon, ServerIcon, WorkflowIcon } from "./Icons";

const icons: Record<SkillIcon, React.ComponentType> = {
  layout: LayoutIcon,
  server: ServerIcon,
  workflow: WorkflowIcon,
};

export default function Skills() {
  return (
    <section id="keahlian" className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Keahlian & Tech Stack"
          title="Perangkat Teknis & Analisis Bisnis"
        />
        <p className="max-w-xs text-sm text-slate-500">
          Kombinasi teknologi pengembangan web modern dan metodologi perancangan
          sistem informasi.
        </p>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-3">
        {site.skills.map((group) => {
          const Icon = icons[group.icon];
          return (
            <article
              key={group.title}
              className="group relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-brand-600/0 via-brand-600/60 to-brand-600/0 opacity-0 transition-opacity group-hover:opacity-100"
              />
              <div className="flex items-center gap-3.5">
                <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 ring-1 ring-brand-100 transition-colors group-hover:bg-brand-600 group-hover:text-white">
                  <Icon />
                </span>
                <div>
                  <h3 className="font-bold text-slate-900">{group.title}</h3>
                  <p className="text-xs text-slate-500">{group.subtitle}</p>
                </div>
              </div>

              <ul className="mt-5 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-slate-200 bg-slate-50 px-3 py-1 text-xs font-medium text-slate-700 transition-colors group-hover:border-brand-100 group-hover:bg-brand-50/50"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </article>
          );
        })}
      </div>
    </section>
  );
}
