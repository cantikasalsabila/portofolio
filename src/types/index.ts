export type ProjectCategory = "Sistem Bisnis" | "Web App";

export interface NavLink {
  label: string;
  href: string;
}

export type CertificateCategory =
  | "Sertifikasi Teknis"
  | "Pelatihan & Bootcamp"
  | "Kompetisi"
  | "Organisasi & Kepanitiaan"
  | "Lainnya";

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  year: string;
  category: CertificateCategory;
  credentialUrl?: string;
  fileUrl: string;
  fileName: string;
  fileType: "image" | "pdf";
  createdAt: string;
}

export interface Stat {
  value: string;
  label: string;
}

export interface InfoItem {
  label: string;
  value: string;
}

export type SkillIcon = "layout" | "server" | "workflow";

export interface SkillGroup {
  title: string;
  subtitle: string;
  icon: SkillIcon;
  items: string[];
}

export interface Project {
  title: string;
  category: ProjectCategory;
  tag: string;
  year: string;
  problem: string;
  solution: string;
  stack: string[];
  href: string;          // URL website yang sudah di-deploy
  image?: string;        // opsional: screenshot, mis. "/projects/kos-hunter.png"
  visual: "dashboard" | "devices" | "table";
}

export interface SocialLink {
  label: string;
  value: string;
  href: string;
  icon: "mail" | "code";
}

export interface SiteConfig {
  name: string;
  shortName: string;
  role: string;
  availability: string;
  headline: [string, string, string];
  intro: string;
  cvUrl: string;
  email: string;
  about: {
    heading: string;
    body: string;
    info: InfoItem[];
  };
  stats: Stat[];
  skills: SkillGroup[];
  projects: Project[];
  socials: SocialLink[];
  nav: NavLink[];
}
