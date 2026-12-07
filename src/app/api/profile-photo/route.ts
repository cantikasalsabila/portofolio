import { connection, NextResponse } from "next/server";
import {
  clearUploadedProfilePhoto,
  getProfilePhotoUrl,
  saveProfilePhoto,
} from "@/lib/storage";

export async function GET() {
  await connection();
  const url = await getProfilePhotoUrl();
  return NextResponse.json({ url });
}

export async function POST(request: Request) {
  try {
    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) {
      return NextResponse.json(
        { error: "Pilih file foto (JPG, PNG, atau WEBP)." },
        { status: 400 },
      );
    }

    const url = await saveProfilePhoto(file);
    return NextResponse.json({ url }, { status: 201 });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Gagal mengunggah foto profil.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}

export async function DELETE() {
  await clearUploadedProfilePhoto();
  const url = await getProfilePhotoUrl();
  return NextResponse.json({ url });
}
