"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import type { CertificateCategory, CertificateItem } from "@/types";
import SectionHeading from "./SectionHeading";
import {
  ArrowUpRightIcon,
  AwardIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  EyeIcon,
  FileTextIcon,
} from "./Icons";

const CATEGORIES: CertificateCategory[] = [
  "Sertifikasi Teknis",
  "Pelatihan & Bootcamp",
  "Kompetisi",
  "Organisasi & Kepanitiaan",
  "Lainnya",
];

type FilterTab = "Semua" | CertificateCategory;

/**
 * Komponen ini HANYA menampilkan sertifikat (read-only).
 * Untuk menambah / mengubah / menghapus sertifikat, edit file
 * `data/certificates.ts` dan taruh gambarnya di `public/certificates/`.
 */
export default function Certificates({
  initialCertificates,
}: {
  initialCertificates: CertificateItem[];
}) {
  const certificates = initialCertificates;
  const [activeFilter, setActiveFilter] = useState<FilterTab>("Semua");
  const [previewId, setPreviewId] = useState<string | null>(null);

  const filtered = useMemo(
    () =>
      activeFilter === "Semua"
        ? certificates
        : certificates.filter((c) => c.category === activeFilter),
    [activeFilter, certificates],
  );

  const categoryCounts = useMemo(() => {
    const map: Record<string, number> = { Semua: certificates.length };
    for (const cat of CATEGORIES) map[cat] = 0;
    for (const c of certificates) {
      map[c.category] = (map[c.category] ?? 0) + 1;
    }
    return map;
  }, [certificates]);

  const previewIndex = useMemo(
    () => filtered.findIndex((c) => c.id === previewId),
    [filtered, previewId],
  );
  const previewItem = previewIndex >= 0 ? filtered[previewIndex] : null;

  useEffect(() => {
    if (!previewId) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setPreviewId(null);
      } else if (filtered.length > 1) {
        if (e.key === "ArrowRight") {
          const next = (previewIndex + 1) % filtered.length;
          setPreviewId(filtered[next].id);
        } else if (e.key === "ArrowLeft") {
          const prev = (previewIndex - 1 + filtered.length) % filtered.length;
          setPreviewId(filtered[prev].id);
        }
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [previewId, filtered, previewIndex]);

  return (
    <section
      id="sertifikat"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      {/* Header */}
      <SectionHeading
        eyebrow="Sertifikat & Lisensi"
        title="Koleksi Sertifikat & Pencapaian"
        description="Bukti kompetensi teknis, pelatihan, kompetisi, serta sertifikasi pendukung yang telah diraih."
      />

      {/* Filter tabs */}
      {certificates.length > 0 && (
        <div
          className="mt-8 flex flex-wrap gap-2"
          role="tablist"
          aria-label="Filter kategori sertifikat"
        >
          {(["Semua", ...CATEGORIES] as FilterTab[]).map((tab) => {
            const count = categoryCounts[tab] ?? 0;
            if (tab !== "Semua" && count === 0) return null;
            const isActive = activeFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(tab)}
                className={`inline-flex items-center gap-1.5 rounded-full border px-4 py-1.5 text-xs font-medium transition-colors ${
                  isActive
                    ? "border-brand-600 bg-brand-50 text-brand-600"
                    : "border-slate-200 bg-white text-slate-600 hover:border-brand-600 hover:text-brand-600"
                }`}
              >
                <span>{tab}</span>
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive
                      ? "bg-brand-600 text-white"
                      : "bg-slate-100 text-slate-500"
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      )}

      {/* Empty state */}
      {certificates.length === 0 ? (
        <div className="mt-10 flex flex-col items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/70 px-6 py-14 text-center">
          <span className="flex h-14 w-14 items-center justify-center rounded-2xl bg-brand-50 text-brand-600 shadow-xs">
            <AwardIcon width={26} height={26} />
          </span>
          <h3 className="mt-4 text-base font-bold text-slate-900">
            Sertifikat akan segera ditambahkan
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-500">
            Koleksi sertifikat pelatihan, kompetisi, dan sertifikasi teknis
            akan ditampilkan di sini.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((cert) => (
            <article
              key={cert.id}
              className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-brand-100 hover:shadow-lg"
            >
              {/* Thumbnail */}
              <button
                type="button"
                onClick={() => setPreviewId(cert.id)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-slate-100 via-white to-brand-50 text-left"
                aria-label={`Lihat sertifikat ${cert.title}`}
              >
                {cert.fileType === "image" ? (
                  <Image
                    src={cert.fileUrl}
                    alt={cert.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-2xl border border-brand-100 bg-white text-brand-600 shadow-sm">
                      <FileTextIcon width={26} height={26} />
                    </span>
                    <span className="mt-3 rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600">
                      Dokumen PDF
                    </span>
                    <span className="mt-1 line-clamp-1 max-w-[85%] text-xs text-slate-400">
                      {cert.fileName}
                    </span>
                  </div>
                )}

                <span className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition-all group-hover:bg-slate-900/20 group-hover:opacity-100">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/95 px-3.5 py-1.5 text-xs font-semibold text-slate-900 shadow-sm">
                    <EyeIcon width={14} height={14} />
                    Pratinjau
                  </span>
                </span>
              </button>

              {/* Content */}
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-medium text-brand-600">
                    {cert.category}
                  </span>
                  <span className="text-xs font-medium text-slate-400">
                    {cert.year}
                  </span>
                </div>

                <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-slate-900">
                  {cert.title}
                </h3>
                <p className="mt-1 text-xs text-slate-500">{cert.issuer}</p>

                {/* Footer actions (hanya lihat & verifikasi) */}
                <div className="mt-auto flex items-center gap-3 border-t border-slate-100 pt-4">
                  <button
                    type="button"
                    onClick={() => setPreviewId(cert.id)}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 hover:text-brand-700"
                  >
                    Lihat
                    <EyeIcon width={13} height={13} />
                  </button>
                  {cert.credentialUrl && (
                    <a
                      href={cert.credentialUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-0.5 text-xs font-medium text-slate-500 hover:text-brand-600"
                    >
                      Kredensial
                      <ArrowUpRightIcon width={13} height={13} />
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Lightbox Preview Modal */}
      {previewItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Pratinjau ${previewItem.title}`}
          onClick={() => setPreviewId(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-3xl bg-white shadow-2xl"
          >
            <div className="flex items-center justify-between gap-4 border-b border-slate-200 px-5 py-4">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-brand-50 px-2.5 py-0.5 text-[11px] font-semibold text-brand-600">
                    {previewItem.category}
                  </span>
                  <span className="text-xs text-slate-500">
                    {previewItem.issuer} · {previewItem.year}
                  </span>
                </div>
                <h3 className="mt-1 truncate text-base font-bold text-slate-900">
                  {previewItem.title}
                </h3>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={previewItem.fileUrl}
                  download={previewItem.fileName}
                  className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 px-3.5 py-1.5 text-xs font-semibold text-slate-700 hover:border-brand-600 hover:text-brand-600"
                >
                  <DownloadIcon width={14} height={14} />
                  Unduh
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewId(null)}
                  aria-label="Tutup pratinjau"
                  className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200"
                >
                  <CloseIcon width={18} height={18} />
                </button>
              </div>
            </div>

            <div className="relative flex-1 overflow-auto bg-slate-100 p-4">
              {previewItem.fileType === "image" ? (
                <div className="relative mx-auto flex min-h-[320px] max-h-[68vh] items-center justify-center">
                  <Image
                    src={previewItem.fileUrl}
                    alt={previewItem.title}
                    width={1200}
                    height={900}
                    className="max-h-[68vh] w-auto rounded-xl object-contain shadow-sm"
                  />
                </div>
              ) : (
                <iframe
                  src={previewItem.fileUrl}
                  title={previewItem.title}
                  className="h-[68vh] w-full rounded-xl border border-slate-200 bg-white"
                />
              )}

              {filtered.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={() => {
                      const prev =
                        (previewIndex - 1 + filtered.length) % filtered.length;
                      setPreviewId(filtered[prev].id);
                    }}
                    aria-label="Sertifikat sebelumnya"
                    className="absolute left-6 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white"
                  >
                    <ChevronLeftIcon width={18} height={18} />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      const next = (previewIndex + 1) % filtered.length;
                      setPreviewId(filtered[next].id);
                    }}
                    aria-label="Sertifikat berikutnya"
                    className="absolute right-6 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/90 text-slate-800 shadow-md hover:bg-white"
                  >
                    <ChevronRightIcon width={18} height={18} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}