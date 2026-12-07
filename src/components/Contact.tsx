"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import SectionHeading from "./SectionHeading";
import { ArrowUpRightIcon, CheckIcon, CodeIcon, CopyIcon, MailIcon } from "./Icons";

const icons = { mail: MailIcon, code: CodeIcon } as const;

const fieldClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-600 focus:outline-none focus:ring-2 focus:ring-brand-600/20";

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  // Prototype statis: form membuka aplikasi email dengan pesan terisi (mailto).
  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = encodeURIComponent(`Pesan dari ${name} (portofolio)`);
    const body = encodeURIComponent(`${message}\n\n— ${name} (${email})`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  }

  async function handleCopyEmail() {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  }

  return (
    <section
      id="kontak"
      className="border-t border-slate-200/80 bg-slate-50/70"
    >
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8 md:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Kontak"
              title="Mari berdiskusi tentang proyek atau peluang magang"
              description="Tersedia untuk peran Full Stack Developer Intern, Business System Analyst, maupun proyek pengembangan web lepas."
            />

            <ul className="mt-8 space-y-3">
              {site.socials.map((s) => {
                const Icon = icons[s.icon];
                const isExternal = s.href.startsWith("http");
                return (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between rounded-2xl border border-slate-200 bg-white p-4 shadow-2xs transition-all hover:border-brand-600"
                    >
                      <span className="flex items-center gap-3">
                        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-50 text-brand-600">
                          <Icon />
                        </span>
                        <span>
                          <span className="block text-sm font-semibold text-slate-900">
                            {s.label}
                          </span>
                          <span className="block text-xs text-slate-500">
                            {s.value}
                          </span>
                        </span>
                      </span>
                      <ArrowUpRightIcon
                        width={16}
                        height={16}
                        className="text-slate-400 transition-colors group-hover:text-brand-600"
                      />
                    </a>
                  </li>
                );
              })}
            </ul>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-brand-600 hover:text-brand-600"
            >
              {copied ? (
                <>
                  <CheckIcon width={14} height={14} className="text-emerald-600" />
                  Email tersalin!
                </>
              ) : (
                <>
                  <CopyIcon width={14} height={14} />
                  Salin alamat email
                </>
              )}
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8"
          >
            <h3 className="text-base font-bold text-slate-900">
              Kirim Pesan Langsung
            </h3>
            <p className="mt-1 text-xs text-slate-500">
              Isi formulir singkat di bawah untuk langsung terhubung via email.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Nama Lengkap
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  className={fieldClass}
                />
              </div>
              <div>
                <label
                  htmlFor="email"
                  className="mb-1.5 block text-xs font-semibold text-slate-700"
                >
                  Alamat Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="nama@perusahaan.com"
                  className={fieldClass}
                />
              </div>
            </div>

            <div className="mt-4">
              <label
                htmlFor="message"
                className="mb-1.5 block text-xs font-semibold text-slate-700"
              >
                Pesan
              </label>
              <textarea
                id="message"
                name="message"
                required
                rows={4}
                placeholder="Ceritakan singkat tentang proyek, posisi magang, atau kolaborasi yang ingin didiskusikan…"
                className={`${fieldClass} resize-none`}
              />
            </div>

            <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-slate-500" aria-live="polite">
                {sent
                  ? "Aplikasi email Anda dibuka. Terima kasih!"
                  : "Balasan rata-rata dalam 1×24 jam kerja."}
              </p>
              <button
                type="submit"
                className="rounded-full bg-brand-600 px-7 py-3 text-sm font-semibold text-white shadow-sm shadow-brand-600/20 transition-colors hover:bg-brand-700"
              >
                Kirim Pesan
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
