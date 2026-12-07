import { promises as fs } from "node:fs";
import { connection } from "next/server";
import { getMimeType, isValidUploadFolder, resolveUploadPath } from "@/lib/storage";

export async function GET(
  _request: Request,
  ctx: RouteContext<"/api/uploads/[folder]/[filename]">,
) {
  await connection();
  const { folder, filename } = await ctx.params;

  if (!isValidUploadFolder(folder)) {
    return new Response("Not Found", { status: 404 });
  }

  const decodedName = decodeURIComponent(filename);
  const filePath = resolveUploadPath(folder, decodedName);
  if (!filePath) {
    return new Response("Forbidden", { status: 403 });
  }

  try {
    const data = await fs.readFile(filePath);
    return new Response(data, {
      status: 200,
      headers: {
        "Content-Type": getMimeType(decodedName),
        "Cache-Control": "public, max-age=3600, stale-while-revalidate=86400",
      },
    });
  } catch {
    return new Response("Not Found", { status: 404 });
  }
}
