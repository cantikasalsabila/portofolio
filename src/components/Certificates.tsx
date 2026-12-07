"use client";

import Image from "next/image";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type ChangeEvent,
  type DragEvent,
  type FormEvent,
} from "react";
import type { CertificateCategory, CertificateItem } from "@/types";
import SectionHeading from "./SectionHeading";
import {
  ArrowUpRightIcon,
  AwardIcon,
  CheckIcon,
  ChevronLeftIcon,
  ChevronRightIcon,
  CloseIcon,
  DownloadIcon,
  EyeIcon,
  FileTextIcon,
  PencilIcon,
  PlusIcon,
  TrashIcon,
  UploadCloudIcon,
} from "./Icons";

const CATEGORIES: CertificateCategory[] = [
  "Sertifikasi Teknis",
  "Pelatihan & Bootcamp",
  "Kompetisi",
  "Organisasi & Kepanitiaan",
  "Lainnya",
];

type FilterTab = "Semua" | CertificateCategory;

interface StagedFile {
  localId: string;
  file: File;
  previewUrl: string | null;
  fileType: "image" | "pdf";
  title: string;
  issuer: string;
  year: string;
  category: CertificateCategory;
  credentialUrl: string;
}

function guessTitle(fileName: string): string {
  const withoutExt = fileName.replace(/\.[^.]+$/, "");
  const cleaned = withoutExt.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return "Sertifikat Baru";
  return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
}

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/15";

export default function Certificates({
  initialCertificates,
}: {
  initialCertificates: CertificateItem[];
}) {
  const [certificates, setCertificates] =
    useState<CertificateItem[]>(initialCertificates);
  const [activeFilter, setActiveFilter] = useState<FilterTab>("Semua");
  const [showUploader, setShowUploader] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [staged, setStaged] = useState<StagedFile[]>([]);
  const [batchIssuer, setBatchIssuer] = useState("");
  const [batchYear, setBatchYear] = useState(String(new Date().getFullYear()));
  const [batchCategory, setBatchCategory] =
    useState<CertificateCategory>("Sertifikasi Teknis");
  const [uploading, setUploading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const [previewId, setPreviewId] = useState<string | null>(null);
  const [editingItem, setEditingItem] = useState<CertificateItem | null>(null);
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [busyId, setBusyId] = useState<string | null>(null);

  const fileInputRef = useRef<HTMLInputElement>(null);

  // Clean up object URLs on unmount
  const stagedRef = useRef<StagedFile[]>([]);
  useEffect(() => {
    stagedRef.current = staged;
  }, [staged]);
  useEffect(() => {
    return () => {
      stagedRef.current.forEach((s) => {
        if (s.previewUrl) URL.revokeObjectURL(s.previewUrl);
      });
    };
  }, []);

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
    if (!previewId && !editingItem) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setPreviewId(null);
        setEditingItem(null);
      } else if (previewId && filtered.length > 1) {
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
  }, [previewId, editingItem, filtered, previewIndex]);

  function addFilesToQueue(fileList: FileList | File[]) {
    setFeedback(null);
    const incoming = Array.from(fileList);
    const valid: StagedFile[] = [];
    const rejected: string[] = [];

    for (const file of incoming) {
      const ext = file.name.split(".").pop()?.toLowerCase() ?? "";
      const isPdf = ext === "pdf" || file.type === "application/pdf";
      const isImage = ["jpg", "jpeg", "png", "webp"].includes(ext);

      if (!isPdf && !isImage) {
        rejected.push(file.name);
        continue;
      }
      if (file.size > 10 * 1024 * 1024) {
        rejected.push(`${file.name} (>10MB)`);
        continue;
      }

      valid.push({
        localId: `${file.name}-${file.size}-${Math.random().toString(36).slice(2)}`,
        file,
        previewUrl: isImage ? URL.createObjectURL(file) : null,
        fileType: isPdf ? "pdf" : "image",
        title: guessTitle(file.name),
        issuer: batchIssuer.trim() || "",
        year: batchYear.trim() || String(new Date().getFullYear()),
        category: batchCategory,
        credentialUrl: "",
      });
    }

    if (rejected.length > 0) {
      setFeedback({
        type: "error",
        text: `Beberapa file dilewati (harus JPG/PNG/WEBP/PDF maks 10 MB): ${rejected.join(", ")}`,
      });
    }
    if (valid.length > 0) {
      setStaged((prev) => [...prev, ...valid]);
      setShowUploader(true);
    }
  }

  function handleFileInput(e: ChangeEvent<HTMLInputElement>) {
    if (e.target.files?.length) {
      addFilesToQueue(e.target.files);
      e.target.value = "";
    }
  }

  function handleDrop(e: DragEvent<HTMLDivElement>) {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files?.length) {
      addFilesToQueue(e.dataTransfer.files);
    }
  }

  function updateStaged(localId: string, patch: Partial<StagedFile>) {
    setStaged((prev) =>
      prev.map((item) => (item.localId === localId ? { ...item, ...patch } : item)),
    );
  }

  function removeStaged(localId: string) {
    setStaged((prev) => {
      const target = prev.find((i) => i.localId === localId);
      if (target?.previewUrl) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((i) => i.localId !== localId);
    });
  }

  function applyBatchDefaults() {
    setStaged((prev) =>
      prev.map((item) => ({
        ...item,
        issuer: batchIssuer.trim() || item.issuer,
        year: batchYear.trim() || item.year,
        category: batchCategory,
      })),
    );
  }

  async function handleUploadAll(e: FormEvent) {
    e.preventDefault();
    if (staged.length === 0) return;

    setUploading(true);
    setFeedback(null);
    try {
      const formData = new FormData();
      const metadata = staged.map((s) => ({
        title: s.title.trim() || guessTitle(s.file.name),
        issuer: s.issuer.trim() || "Penerbit / Lembaga",
        year: s.year.trim() || String(new Date().getFullYear()),
        category: s.category,
        credentialUrl: s.credentialUrl.trim() || undefined,
      }));

      for (const item of staged) {
        formData.append("files", item.file);
      }
      formData.append("metadata", JSON.stringify(metadata));

      const res = await fetch("/api/certificates", {
        method: "POST",
        body: formData,
      });
      const data = (await res.json()) as {
        certificates?: CertificateItem[];
        created?: CertificateItem[];
        error?: string;
      };

      if (!res.ok) {
        throw new Error(data.error ?? "Gagal mengunggah sertifikat.");
      }

      if (Array.isArray(data.certificates)) {
        setCertificates(data.certificates);
      }
      staged.forEach((s) => {
        if (s.previewUrl) URL.revokeObjectURL(s.previewUrl);
      });
      setStaged([]);
      setFeedback({
        type: "success",
        text: `${data.created?.length ?? metadata.length} sertifikat berhasil disimpan ke portofolio.`,
      });
      setActiveFilter("Semua");
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal mengunggah sertifikat.",
      });
    } finally {
      setUploading(false);
    }
  }

  async function handleDelete(id: string) {
    setBusyId(id);
    setFeedback(null);
    try {
      const res = await fetch(`/api/certificates/${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      const data = (await res.json()) as {
        certificates?: CertificateItem[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error ?? "Gagal menghapus sertifikat.");
      if (Array.isArray(data.certificates)) {
        setCertificates(data.certificates);
      }
      if (previewId === id) setPreviewId(null);
      setConfirmDeleteId(null);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal menghapus sertifikat.",
      });
    } finally {
      setBusyId(null);
    }
  }

  async function handleSaveEdit(e: FormEvent) {
    e.preventDefault();
    if (!editingItem) return;
    setBusyId(editingItem.id);
    setFeedback(null);
    try {
      const res = await fetch(
        `/api/certificates/${encodeURIComponent(editingItem.id)}`,
        {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            title: editingItem.title,
            issuer: editingItem.issuer,
            year: editingItem.year,
            category: editingItem.category,
            credentialUrl: editingItem.credentialUrl ?? "",
          }),
        },
      );
      const data = (await res.json()) as {
        certificates?: CertificateItem[];
        error?: string;
      };
      if (!res.ok) throw new Error(data.error ?? "Gagal memperbarui sertifikat.");
      if (Array.isArray(data.certificates)) {
        setCertificates(data.certificates);
      }
      setEditingItem(null);
    } catch (err) {
      setFeedback({
        type: "error",
        text: err instanceof Error ? err.message : "Gagal memperbarui sertifikat.",
      });
    } finally {
      setBusyId(null);
    }
  }

  return (
    <section
      id="sertifikat"
      className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Sertifikat & Lisensi"
          title="Koleksi Sertifikat & Pencapaian"
          description="Bukti kompetensi teknis, pelatihan, kompetisi, serta sertifikasi pendukung yang telah diraih."
        />

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              setShowUploader((v) => !v);
              setFeedback(null);
            }}
            className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
              showUploader
                ? "border border-slate-200 bg-slate-100 text-slate-700 hover:bg-slate-200"
                : "bg-brand-600 text-white shadow-sm shadow-brand-600/20 hover:bg-brand-700"
            }`}
          >
            {showUploader ? (
              <>
                <CloseIcon width={16} height={16} />
                Tutup Panel Upload
              </>
            ) : (
              <>
                <PlusIcon width={16} height={16} />
                Upload Sertifikat
              </>
            )}
          </button>
        </div>
      </div>

      {/* Feedback banner */}
      {feedback && (
        <div
          role="status"
          className={`mt-6 flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm ${
            feedback.type === "success"
              ? "border-emerald-200 bg-emerald-50 text-emerald-800"
              : "border-rose-200 bg-rose-50 text-rose-700"
          }`}
        >
          <span className="flex items-center gap-2 font-medium">
            {feedback.type === "success" && <CheckIcon width={16} height={16} />}
            {feedback.text}
          </span>
          <button
            type="button"
            onClick={() => setFeedback(null)}
            aria-label="Tutup notifikasi"
            className="rounded-full p-1 opacity-70 hover:opacity-100"
          >
            <CloseIcon width={14} height={14} />
          </button>
        </div>
      )}

      {/* Batch Upload Drawer */}
      {showUploader && (
        <form
          onSubmit={handleUploadAll}
          className="mt-8 rounded-3xl border border-brand-100 bg-gradient-to-b from-brand-50/50 to-white p-5 shadow-sm sm:p-7"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-base font-bold text-slate-900">
                Upload Kumpulan Sertifikat
              </h3>
              <p className="mt-0.5 text-xs text-slate-500">
                Pilih atau seret banyak file sekaligus (JPG, PNG, WEBP, atau PDF,
                maks. 10 MB/file).
              </p>
            </div>
            <button
              type="button"
              onClick={() => fileInputRef.current?.click()}
              className="inline-flex items-center justify-center gap-1.5 rounded-full border border-brand-200 bg-white px-4 py-2 text-xs font-semibold text-brand-600 transition-colors hover:bg-brand-50"
            >
              <PlusIcon width={14} height={14} />
              Pilih Banyak File
            </button>
          </div>

          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept=".jpg,.jpeg,.png,.webp,.pdf,image/jpeg,image/png,image/webp,application/pdf"
            onChange={handleFileInput}
            className="sr-only"
          />

          {/* Dropzone */}
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setIsDragging(true);
            }}
            onDragLeave={() => setIsDragging(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`mt-4 flex cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-6 py-9 text-center transition-all ${
              isDragging
                ? "border-brand-600 bg-brand-50/80"
                : "border-slate-200 bg-white/80 hover:border-brand-400 hover:bg-brand-50/30"
            }`}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-50 text-brand-600">
              <UploadCloudIcon width={24} height={24} />
            </span>
            <p className="mt-3 text-sm font-semibold text-slate-800">
              Seret &amp; lepas kumpulan sertifikat di sini, atau klik untuk memilih
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Mendukung upload banyak file sekaligus · JPG, PNG, WEBP, PDF
            </p>
          </div>

          {/* Staged queue */}
          {staged.length > 0 && (
            <div className="mt-6 space-y-4">
              {/* Batch defaults helper */}
              <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-4">
                <div className="flex flex-col gap-3 lg:flex-row lg:items-end">
                  <div className="flex-1">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      Penerbit Default (Opsional)
                    </label>
                    <input
                      type="text"
                      value={batchIssuer}
                      onChange={(e) => setBatchIssuer(e.target.value)}
                      placeholder="Contoh: Dicoding / Kominfo / Polinema"
                      className={inputClass}
                    />
                  </div>
                  <div className="w-full lg:w-28">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      Tahun
                    </label>
                    <input
                      type="text"
                      value={batchYear}
                      onChange={(e) => setBatchYear(e.target.value)}
                      placeholder="2026"
                      className={inputClass}
                    />
                  </div>
                  <div className="w-full lg:w-52">
                    <label className="mb-1 block text-[11px] font-semibold text-slate-600">
                      Kategori Default
                    </label>
                    <select
                      value={batchCategory}
                      onChange={(e) =>
                        setBatchCategory(e.target.value as CertificateCategory)
                      }
                      className={inputClass}
                    >
                      {CATEGORIES.map((cat) => (
                        <option key={cat} value={cat}>
                          {cat}
                        </option>
                      ))}
                    </select>
                  </div>
                  <button
                    type="button"
                    onClick={applyBatchDefaults}
                    className="rounded-xl border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-600 hover:text-brand-600"
                  >
                    Terapkan ke semua ({staged.length})
                  </button>
                </div>
              </div>

              {/* Per-file editable rows */}
              <div className="max-h-[420px] space-y-3 overflow-y-auto pr-1">
                {staged.map((item) => (
                  <div
                    key={item.localId}
                    className="grid items-start gap-3 rounded-2xl border border-slate-200 bg-white p-3.5 sm:grid-cols-[72px_1fr_auto]"
                  >
                    {/* Preview */}
                    <div className="relative flex h-14 w-[72px] items-center justify-center overflow-hidden rounded-xl border border-slate-200 bg-slate-50">
                      {item.fileType === "image" && item.previewUrl ? (
                        <Image
                          src={item.previewUrl}
                          alt={item.title}
                          fill
                          unoptimized
                          className="object-cover"
                        />
                      ) : (
                        <div className="flex flex-col items-center text-brand-600">
                          <FileTextIcon width={20} height={20} />
                          <span className="mt-0.5 text-[9px] font-bold">PDF</span>
                        </div>
                      )}
                    </div>

                    {/* Fields */}
                    <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
                      <input
                        type="text"
                        required
                        value={item.title}
                        onChange={(e) =>
                          updateStaged(item.localId, { title: e.target.value })
                        }
                        placeholder="Judul sertifikat"
                        aria-label="Judul sertifikat"
                        className={inputClass}
                      />
                      <input
                        type="text"
                        value={item.issuer}
                        onChange={(e) =>
                          updateStaged(item.localId, { issuer: e.target.value })
                        }
                        placeholder="Penerbit / Lembaga"
                        aria-label="Penerbit sertifikat"
                        className={inputClass}
                      />
                      <div className="grid grid-cols-[84px_1fr] gap-2 sm:col-span-2 lg:col-span-2">
                        <input
                          type="text"
                          value={item.year}
                          onChange={(e) =>
                            updateStaged(item.localId, { year: e.target.value })
                          }
                          placeholder="Tahun"
                          aria-label="Tahun sertifikat"
                          className={inputClass}
                        />
                        <select
                          value={item.category}
                          onChange={(e) =>
                            updateStaged(item.localId, {
                              category: e.target.value as CertificateCategory,
                            })
                          }
                          aria-label="Kategori sertifikat"
                          className={inputClass}
                        >
                          {CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>
                      <input
                        type="url"
                        value={item.credentialUrl}
                        onChange={(e) =>
                          updateStaged(item.localId, {
                            credentialUrl: e.target.value,
                          })
                        }
                        placeholder="Link verifikasi kredensial (opsional)"
                        aria-label="Link kredensial"
                        className={`${inputClass} sm:col-span-2 lg:col-span-4`}
                      />
                    </div>

                    <button
                      type="button"
                      onClick={() => removeStaged(item.localId)}
                      aria-label={`Hapus ${item.file.name} dari antrean`}
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                    >
                      <TrashIcon width={15} height={15} />
                    </button>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200 pt-4">
                <p className="text-xs text-slate-500">
                  Siap mengunggah{" "}
                  <strong className="text-slate-800">{staged.length}</strong>{" "}
                  sertifikat
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      staged.forEach((s) => {
                        if (s.previewUrl) URL.revokeObjectURL(s.previewUrl);
                      });
                      setStaged([]);
                    }}
                    disabled={uploading}
                    className="rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                  >
                    Bersihkan
                  </button>
                  <button
                    type="submit"
                    disabled={uploading}
                    className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-6 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-brand-700 disabled:opacity-60"
                  >
                    <UploadCloudIcon width={15} height={15} />
                    {uploading
                      ? "Menyimpan Sertifikat…"
                      : `Simpan Semua (${staged.length})`}
                  </button>
                </div>
              </div>
            </div>
          )}
        </form>
      )}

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
            Belum ada sertifikat yang diunggah
          </h3>
          <p className="mt-1.5 max-w-md text-sm text-slate-500">
            Tambahkan kumpulan sertifikat pelatihan, kompetisi, atau sertifikasi
            teknis Anda agar perekrut dapat melihatnya langsung.
          </p>
          <button
            type="button"
            onClick={() => setShowUploader(true)}
            className="mt-5 inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-brand-700"
          >
            <UploadCloudIcon width={16} height={16} />
            Upload Kumpulan Sertifikat
          </button>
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
                    unoptimized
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

                {/* Footer actions */}
                <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                  <div className="flex items-center gap-2">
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

                  <div className="flex items-center gap-1">
                    {confirmDeleteId === cert.id ? (
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => handleDelete(cert.id)}
                          disabled={busyId === cert.id}
                          className="rounded-full bg-rose-600 px-2.5 py-1 text-[11px] font-semibold text-white hover:bg-rose-700 disabled:opacity-50"
                        >
                          Hapus
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(null)}
                          className="rounded-full bg-slate-100 px-2 py-1 text-[11px] font-medium text-slate-600 hover:bg-slate-200"
                        >
                          Batal
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          type="button"
                          onClick={() => setEditingItem(cert)}
                          aria-label={`Edit ${cert.title}`}
                          title="Edit detail sertifikat"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700"
                        >
                          <PencilIcon width={13} height={13} />
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmDeleteId(cert.id)}
                          aria-label={`Hapus ${cert.title}`}
                          title="Hapus sertifikat"
                          className="flex h-7 w-7 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                        >
                          <TrashIcon width={13} height={13} />
                        </button>
                      </>
                    )}
                  </div>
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
                    unoptimized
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

      {/* Edit Metadata Modal */}
      {editingItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Edit detail sertifikat"
          onClick={() => setEditingItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-xs"
        >
          <form
            onSubmit={handleSaveEdit}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-base font-bold text-slate-900">
                Edit Detail Sertifikat
              </h3>
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                aria-label="Tutup modal edit"
                className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 text-slate-600 hover:bg-slate-200"
              >
                <CloseIcon width={16} height={16} />
              </button>
            </div>

            <div className="mt-4 space-y-3">
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Judul Sertifikat
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.title}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, title: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Penerbit / Lembaga
                </label>
                <input
                  type="text"
                  required
                  value={editingItem.issuer}
                  onChange={(e) =>
                    setEditingItem({ ...editingItem, issuer: e.target.value })
                  }
                  className={inputClass}
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Tahun
                  </label>
                  <input
                    type="text"
                    required
                    value={editingItem.year}
                    onChange={(e) =>
                      setEditingItem({ ...editingItem, year: e.target.value })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-semibold text-slate-700">
                    Kategori
                  </label>
                  <select
                    value={editingItem.category}
                    onChange={(e) =>
                      setEditingItem({
                        ...editingItem,
                        category: e.target.value as CertificateCategory,
                      })
                    }
                    className={inputClass}
                  >
                    {CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label className="mb-1 block text-xs font-semibold text-slate-700">
                  Link Kredensial (Opsional)
                </label>
                <input
                  type="url"
                  value={editingItem.credentialUrl ?? ""}
                  onChange={(e) =>
                    setEditingItem({
                      ...editingItem,
                      credentialUrl: e.target.value,
                    })
                  }
                  placeholder="https://..."
                  className={inputClass}
                />
              </div>
            </div>

            <div className="mt-5 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setEditingItem(null)}
                className="rounded-full border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={busyId === editingItem.id}
                className="rounded-full bg-brand-600 px-5 py-2 text-xs font-semibold text-white hover:bg-brand-700 disabled:opacity-60"
              >
                {busyId === editingItem.id ? "Menyimpan…" : "Simpan Perubahan"}
              </button>
            </div>
          </form>
        </div>
      )}
    </section>
  );
}
