"use client";

import { useMemo, useState } from "react";
import { site } from "@/data/site";
import type { ProjectCategory } from "@/types";
import SectionHeading from "./SectionHeading";
import ProjectVisual from "./ProjectVisual";
import { ArrowRightIcon } from "./Icons";

type Filter = "Semua" | ProjectCategory;
const filters: Filter[] = ["Semua", "Sistem Bisnis", "Web App"];

export default function Projects() {
  const [active, setActive] = useState<Filter>("Semua");

  const visible = useMemo(
    () =>
      active === "Semua"
        ? site.projects
        : site.projects.filter((p) => p.category === active),
    [active],
  );

  return (
    <section id="proyek" className="border-y border-slate-200 bg-slate-50">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <SectionHeading eyebrow="Proyek Unggulan" title="Studi Kasus Terpilih" />

          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter proyek">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active === f}
                onClick={() => setActive(f)}
                className={`rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  active === f
                    ? "border-brand-600 bg-brand-50 text-brand-600"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-600 hover:text-brand-600"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {visible.map((p) => (
            <article
              key={p.title}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xs transition-all hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-lg"
            >
              <div className="p-3">
                <ProjectVisual variant={p.visual} />
              </div>

              <div className="flex flex-1 flex-col px-6 pb-2 pt-3">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
                    {p.tag}
                  </span>
                  <span className="text-xs text-slate-500">{p.year}</span>
                </div>

                <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900">
                  {p.title}
                </h3>

                <div className="mt-4 space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600">
                  <p>
                    <strong className="font-semibold text-slate-900">Masalah:</strong>{" "}
                    {p.problem}
                  </p>
                  <p>
                    <strong className="font-semibold text-slate-900">
                      Solusi &amp; Dampak:
                    </strong>{" "}
                    {p.solution}
                  </p>
                </div>
              </div>

              <div className="mt-4 flex items-center justify-between border-t border-slate-200 px-6 py-4">
                <p className="text-xs text-slate-500">{p.stack.join(" · ")}</p>
                <a
                  href={p.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-brand-600 hover:text-brand-700"
                >
                  Minta Demo
                  <ArrowRightIcon width={16} height={16} />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
