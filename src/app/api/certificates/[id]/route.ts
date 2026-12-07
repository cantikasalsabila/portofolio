import { NextResponse } from "next/server";
import {
  CERTIFICATE_CATEGORIES,
  deleteCertificateFile,
  readCertificates,
  writeCertificates,
} from "@/lib/storage";
import type { CertificateCategory } from "@/types";

export async function PATCH(
  request: Request,
  ctx: RouteContext<"/api/certificates/[id]">,
) {
  const { id } = await ctx.params;
  const body = (await request.json().catch(() => null)) as Record<string, unknown> | null;
  if (!body) {
    return NextResponse.json({ error: "Payload tidak valid." }, { status: 400 });
  }

  const items = await readCertificates();
  const index = items.findIndex((item) => item.id === id);
  if (index === -1) {
    return NextResponse.json({ error: "Sertifikat tidak ditemukan." }, { status: 404 });
  }

  const current = items[index];
  const nextCategory =
    typeof body.category === "string" &&
    CERTIFICATE_CATEGORIES.includes(body.category as CertificateCategory)
      ? (body.category as CertificateCategory)
      : current.category;

  const updatedItem = {
    ...current,
    title:
      typeof body.title === "string" && body.title.trim()
        ? body.title.trim()
        : current.title,
    issuer:
      typeof body.issuer === "string" && body.issuer.trim()
        ? body.issuer.trim()
        : current.issuer,
    year:
      typeof body.year === "string" && body.year.trim()
        ? body.year.trim()
        : current.year,
    category: nextCategory,
    credentialUrl:
      typeof body.credentialUrl === "string"
        ? body.credentialUrl.trim() || undefined
        : current.credentialUrl,
  };

  items[index] = updatedItem;
  await writeCertificates(items);

  return NextResponse.json({ certificate: updatedItem, certificates: items });
}

export async function DELETE(
  _request: Request,
  ctx: RouteContext<"/api/certificates/[id]">,
) {
  const { id } = await ctx.params;
  const items = await readCertificates();
  const target = items.find((item) => item.id === id);
  if (!target) {
    return NextResponse.json({ error: "Sertifikat tidak ditemukan." }, { status: 404 });
  }

  await deleteCertificateFile(target.fileUrl);
  const remaining = items.filter((item) => item.id !== id);
  await writeCertificates(remaining);

  return NextResponse.json({ deletedId: id, certificates: remaining });
}
