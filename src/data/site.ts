import type { SiteConfig } from "@/types";

/**
 * ============================================================
 *  SATU-SATUNYA FILE YANG PERLU ANDA EDIT UNTUK ISI KONTEN
 *  Ganti teks bertanda [EDIT] dengan data asli Anda.
 * ============================================================
 */
export const site: SiteConfig = {
  name: "Cantika Salsabila Azahra",
  shortName: "Cantika",
  role: "Full Stack Developer",
  availability: "Terbuka untuk Magang & Kolaborasi",

  headline: ["Halo", "Saya Cantika Salsabila"],
  intro:
    "Mahasiswa Sistem Informasi Bisnis & Full Stack Developer. Saya merancang alur sistem yang efisien dan membangun aplikasi web cepat, serta siap pakai untuk operasional nyata.",

  cvUrl: "/CV-CantikaSalsabila%20(5).pdf", // [EDIT] taruh file CV di folder /public
  email: "cantikasalsabila0707@gmail.com", // [EDIT]

  stats: [
    { value: "Next.js · Laravel", label: "Stack utama" },
    { value: "D4 SIB", label: "Politeknik Negeri Malang" },
  ],

  about: {
    heading: "Berpikir dari proses bisnis sebelum menulis baris kode pertama",
    body: "Sebagai mahasiswa Sistem Informasi Bisnis, saya terbiasa menjembatani kebutuhan pemangku kepentingan non-teknis dengan implementasi teknis. Setiap proyek dimulai dari pemetaan alur kerja, perancangan basis data relasional, hingga antarmuka yang intuitif.",
    info: [
      { label: "Pendidikan", value: "D4 Sistem Informasi Bisnis, Polinema" },
      { label: "Fokus Utama", value: "Full Stack & Sistem Bisnis" },
      { label: "Domisili", value: "Malang, ID" },
    ],
  },

  skills: [
    {
      title: "Frontend",
      subtitle: "Antarmuka Responsif",
      icon: "layout",
      items: ["React / Next.js", "TypeScript", "Tailwind CSS"], // [EDIT]
    },
    {
      title: "Backend & Data",
      subtitle: "API & Basis Data",
      icon: "server",
      items: ["Laravel", "MySQL", "REST API"], // [EDIT]
    },
    // {
    //   title: "Sistem Bisnis",
    //   subtitle: "Analisis & Arsitektur",
    //   icon: "workflow",
    //   items: ["Analisis Proses", "Perancangan ERD", "Flowchart & DFD"], // [EDIT]
    // },
  ],

  projects: [
      {
      title: "Kos Hunter",
      category: "Web App",
      tag: "Web App",
      year: "2026",
      problem: "Pencarian dan pengelolaan informasi kos masih tersebar dan tidak terpusat.",
      solution: "Membangun platform web dengan Next.js dan backend Laravel untuk menelusuri daftar kos secara cepat.",
      stack: ["Next.js", "TypeScript", "Tailwind", "Laravel"],
      href: "https://kos-hunter-cy7.vercel.app/dashboard",
      image: "/projects/image.png",
      visual: "devices",
    },
    // {
    //   title: "Aplikasi Web Praktik Kerja Industri",
    //   category: "Web App",
    //   tag: "Pengalaman Industri",
    //   year: "2026",
    //   problem: "Jelaskan masalah bisnis yang Anda selesaikan saat PKL di PT. Ganda Alam Makmur.",
    //   solution: "Jelaskan solusi dan dampak yang Anda kerjakan sebagai Web Developer.",
    //   stack: ["Laravel", "MySQL"],
    //   href: "#kontak",
    //   visual: "dashboard",
    // },
    // {
    //   title: "Analisis HPP & Kartu Persediaan",
    //   category: "Sistem Bisnis",
    //   tag: "Studi Kasus",
    //   year: "2026",
    //   problem: "Perhitungan harga pokok penjualan membutuhkan pencatatan persediaan yang konsisten.", // [EDIT]
    //   solution:
    //     "Menyusun kartu persediaan dengan metode FIFO/LIFO/rata-rata untuk studi kasus WarungSync.", // [EDIT]
    //   stack: ["Akuntansi", "Excel", "Analisis Proses"],
    //   href: "#kontak",
    //   visual: "table",
    // },
  ],

  socials: [
    {
      label: "Email",
      value: "cantikasalsabila0707@gmail.com", // [EDIT]
      href: "mailto:cantikasalsabila0707@gmail.com", // [EDIT]
      icon: "mail",
    },
    {
      label: "GitHub & LinkedIn",
      value: "github.com/cantikasalsabila", // [EDIT]
      href: "https://github.com/cantikasalsabila", // [EDIT]
      icon: "code",
    },
  ],

  nav: [
    { label: "Tentang", href: "#tentang" },
    { label: "Keahlian", href: "#keahlian" },
    { label: "Proyek", href: "#proyek" },
    { label: "Sertifikat", href: "#sertifikat" },
    { label: "Kontak", href: "#kontak" },
  ],
};
