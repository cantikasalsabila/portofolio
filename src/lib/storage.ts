import { promises as fs } from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import type { CertificateCategory, CertificateItem } from "@/types";

const DATA_DIR = path.join(process.cwd(), "storage", "data");
const CERTIFICATES_FILE = path.join(DATA_DIR, "certificates.json");
const UPLOADS_ROOT = path.join(process.cwd(), "storage", "uploads");
const CERTIFICATES_DIR = path.join(UPLOADS_ROOT, "certificates");
const PROFILE_DIR = path.join(UPLOADS_ROOT, "profile");

export const CERTIFICATE_CATEGORIES: CertificateCategory[] = [
  "Sertifikasi Teknis",
  "Pelatihan & Bootcamp",
  "Kompetisi",
  "Organisasi & Kepanitiaan",
  "Lainnya",
];

const ALLOWED_IMAGE_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
const ALLOWED_CERT_EXT = new Set([...ALLOWED_IMAGE_EXT, ".pdf"]);

const MIME_MAP: Record<string, string> = {
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".pdf": "application/pdf",
};

export const MAX_CERT_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
export const MAX_PROFILE_FILE_SIZE = 5 * 1024 * 1024; // 5 MB

async function ensureDirs() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  await fs.mkdir(CERTIFICATES_DIR, { recursive: true });
  await fs.mkdir(PROFILE_DIR, { recursive: true });
}

export function sanitizeBaseName(originalName: string): string {
  const ext = path.extname(originalName).toLowerCase();
  const base = path.basename(originalName, path.extname(originalName));
  const clean = base
    .normalize("NFKD")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .toLowerCase()
    .slice(0, 48);
  return `${clean || "file"}-${crypto.randomUUID().slice(0, 8)}${ext}`;
}

export function titleFromFilename(fileName: string): string {
  const base = path.basename(fileName, path.extname(fileName));
  const cleaned = base.replace(/[-_]+/g, " ").replace(/\s+/g, " ").trim();
  if (!cleaned) return "Sertifikat Baru";
  return cleaned.replace(/\b\w/g, (c) => c.toUpperCase());
}

export function getMimeType(filename: string): string {
  const ext = path.extname(filename).toLowerCase();
  return MIME_MAP[ext] ?? "application/octet-stream";
}

export function isValidUploadFolder(folder: string): folder is "certificates" | "profile" {
  return folder === "certificates" || folder === "profile";
}

export function resolveUploadPath(folder: "certificates" | "profile", filename: string): string | null {
  const safeName = path.basename(filename);
  if (!safeName || safeName !== filename || safeName.startsWith(".")) {
    return null;
  }
  const baseDir = folder === "certificates" ? CERTIFICATES_DIR : PROFILE_DIR;
  const target = path.resolve(baseDir, safeName);
  if (!target.startsWith(path.resolve(baseDir) + path.sep)) {
    return null;
  }
  return target;
}

export async function readCertificates(): Promise<CertificateItem[]> {
  await ensureDirs();
  try {
    const raw = await fs.readFile(CERTIFICATES_FILE, "utf8");
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as CertificateItem[];
  } catch {
    return [];
  }
}

export async function writeCertificates(items: CertificateItem[]): Promise<void> {
  await ensureDirs();
  await fs.writeFile(CERTIFICATES_FILE, JSON.stringify(items, null, 2), "utf8");
}

export async function saveCertificateFile(file: File): Promise<{
  savedName: string;
  fileUrl: string;
  fileType: "image" | "pdf";
}> {
  await ensureDirs();
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED_CERT_EXT.has(ext)) {
    throw new Error(`Format file "${file.name}" tidak didukung. Gunakan JPG, PNG, WEBP, atau PDF.`);
  }
  if (file.size > MAX_CERT_FILE_SIZE) {
    throw new Error(`Ukuran file "${file.name}" melebihi batas 10 MB.`);
  }

  const savedName = sanitizeBaseName(file.name);
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(CERTIFICATES_DIR, savedName), buffer);

  return {
    savedName,
    fileUrl: `/api/uploads/certificates/${encodeURIComponent(savedName)}`,
    fileType: ext === ".pdf" ? "pdf" : "image",
  };
}

export async function deleteCertificateFile(fileUrl: string): Promise<void> {
  const prefix = "/api/uploads/certificates/";
  if (!fileUrl.startsWith(prefix)) return;
  const filename = decodeURIComponent(fileUrl.slice(prefix.length));
  const target = resolveUploadPath("certificates", filename);
  if (!target) return;
  try {
    await fs.unlink(target);
  } catch {
    // Ignore missing file on disk
  }
}

export async function getProfilePhotoUrl(): Promise<string | null> {
  await ensureDirs();
  try {
    const files = await fs.readdir(PROFILE_DIR);
    const valid = files
      .filter((f) => ALLOWED_IMAGE_EXT.has(path.extname(f).toLowerCase()))
      .sort()
      .reverse();
    if (valid.length > 0) {
      return `/api/uploads/profile/${encodeURIComponent(valid[0])}`;
    }
  } catch {
    // Ignore if dir doesn't exist yet
  }

  // Fallback check if user manually added /public/profile.jpg or /public/profile.png
  for (const candidate of ["profile.jpg", "profile.jpeg", "profile.png", "profile.webp"]) {
    try {
      await fs.access(path.join(process.cwd(), "public", candidate));
      return `/${candidate}`;
    } catch {
      // continue
    }
  }
  return null;
}

export async function saveProfilePhoto(file: File): Promise<string> {
  await ensureDirs();
  const ext = path.extname(file.name).toLowerCase();
  if (!ALLOWED_IMAGE_EXT.has(ext)) {
    throw new Error("Format foto harus JPG, PNG, atau WEBP.");
  }
  if (file.size > MAX_PROFILE_FILE_SIZE) {
    throw new Error("Ukuran foto maksimal 5 MB.");
  }

  // Remove older uploaded profile photos so only the active one remains
  const existing = await fs.readdir(PROFILE_DIR);
  await Promise.all(
    existing.map((f) => fs.unlink(path.join(PROFILE_DIR, f)).catch(() => undefined)),
  );

  const savedName = `avatar-${Date.now()}${ext}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  await fs.writeFile(path.join(PROFILE_DIR, savedName), buffer);

  return `/api/uploads/profile/${encodeURIComponent(savedName)}`;
}

export async function clearUploadedProfilePhoto(): Promise<void> {
  await ensureDirs();
  const existing = await fs.readdir(PROFILE_DIR);
  await Promise.all(
    existing.map((f) => fs.unlink(path.join(PROFILE_DIR, f)).catch(() => undefined)),
  );
}
