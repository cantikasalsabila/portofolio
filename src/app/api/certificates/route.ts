import crypto from "node:crypto";
import { connection, NextResponse } from "next/server";
import {
  CERTIFICATE_CATEGORIES,
  readCertificates,
  saveCertificateFile,
  titleFromFilename,
  writeCertificates,
} from "@/lib/storage";
import type { CertificateCategory, CertificateItem } from "@/types";

interface MetadataInput {
  title?: string;
  issuer?: string;
  year?: string;
  category?: CertificateCategory;
  credentialUrl?: string;
}

function normalizeCategory(value: unknown): CertificateCategory {
  if (typeof value === "string" && CERTIFICATE_CATEGORIES.includes(value as CertificateCategory)) {
    return value as CertificateCategory;
  }
  return "Sertifikasi Teknis";
}

export async function GET() {
  await connection();
  const items = await readCertificates();
  return NextResponse.json({ certificates: items });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const files = formData
      .getAll("files")
      .filter((entry): entry is File => entry instanceof File && entry.size > 0);

    if (files.length === 0) {
      return NextResponse.json(
        { error: "Pilih minimal satu file sertifikat (JPG, PNG, WEBP, atau PDF)." },
        { status: 400 },
      );
    }

    let metaList: MetadataInput[] = [];
    const metaRaw = formData.get("metadata");
    if (typeof metaRaw === "string" && metaRaw.trim()) {
      try {
        const parsed = JSON.parse(metaRaw);
        if (Array.isArray(parsed)) {
          metaList = parsed;
        }
      } catch {
        return NextResponse.json(
          { error: "Format metadata sertifikat tidak valid." },
          { status: 400 },
        );
      }
    }

    const created: CertificateItem[] = [];
    const now = new Date().toISOString();
    const currentYear = String(new Date().getFullYear());

    for (let i = 0; i < files.length; i++) {
      const file = files[i];
      const meta = metaList[i] ?? {};
      const saved = await saveCertificateFile(file);

      const title =
        typeof meta.title === "string" && meta.title.trim()
          ? meta.title.trim()
          : titleFromFilename(file.name);

      const issuer =
        typeof meta.issuer === "string" && meta.issuer.trim()
          ? meta.issuer.trim()
          : "Penerbit / Lembaga";

      const year =
        typeof meta.year === "string" && meta.year.trim()
          ? meta.year.trim()
          : currentYear;

      const credentialUrl =
        typeof meta.credentialUrl === "string" && meta.credentialUrl.trim()
          ? meta.credentialUrl.trim()
          : undefined;

      created.push({
        id: crypto.randomUUID(),
        title,
        issuer,
        year,
        category: normalizeCategory(meta.category),
        credentialUrl,
        fileUrl: saved.fileUrl,
        fileName: file.name,
        fileType: saved.fileType,
        createdAt: now,
      });
    }

    const existing = await readCertificates();
    const updated = [...created, ...existing];
    await writeCertificates(updated);

    return NextResponse.json({ created, certificates: updated }, { status: 201 });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Gagal mengunggah sertifikat.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
