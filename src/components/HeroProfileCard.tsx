// "use client";

// import Image from "next/image";
// import { useRef, useState, type ChangeEvent } from "react";
// import { site } from "@/data/site";
// import { CameraIcon, TrashIcon } from "./Icons";

// function getInitials(name: string) {
//   return name
//     .split(" ")
//     .filter(Boolean)
//     .slice(0, 2)
//     .map((w) => w[0])
//     .join("")
//     .toUpperCase();
// }

// export default function HeroProfileCard({
//   initialPhotoUrl,
// }: {
//   initialPhotoUrl: string | null;
// }) {
//   const [photoUrl, setPhotoUrl] = useState<string | null>(initialPhotoUrl);
//   const [uploading, setUploading] = useState(false);
//   const [error, setError] = useState<string | null>(null);
//   const inputRef = useRef<HTMLInputElement>(null);

//   async function handleFileChange(e: ChangeEvent<HTMLInputElement>) {
//     const file = e.target.files?.[0];
//     if (!file) return;
//     setError(null);
//     setUploading(true);
//     try {
//       const formData = new FormData();
//       formData.append("file", file);
//       const res = await fetch("/api/profile-photo/foto-profile.jpeg", {
//         method: "POST",
//         body: formData,
//       });
//       const data = (await res.json()) as { url?: string; error?: string };
//       if (!res.ok) {
//         throw new Error(data.error ?? "Gagal mengunggah foto.");
//       }
//       setPhotoUrl(data.url ?? null);
//     } catch (err) {
//       setError(err instanceof Error ? err.message : "Gagal mengunggah foto.");
//     } finally {
//       setUploading(false);
//       if (inputRef.current) inputRef.current.value = "";
//     }
//   }

//   async function handleRemovePhoto() {
//     setError(null);
//     setUploading(true);
//     try {
//       const res = await fetch("/api/profile-photo/foto-profile.jpeg", { method: "DELETE" });
//       const data = (await res.json()) as { url?: string | null };
//       setPhotoUrl(data.url ?? null);
//     } catch {
//       setError("Gagal menghapus foto.");
//     } finally {
//       setUploading(false);
//     }
//   }

//   return (
//     <div className="relative mx-auto w-full max-w-[310px] lg:ml-auto lg:mr-0">
//       {/* Soft ambient aura */}
//       <div
//         aria-hidden="true"
//         className="pointer-events-none absolute -inset-3 -z-10 rounded-[36px] bg-gradient-to-br from-brand-100/70 via-white to-slate-100/80 blur-xl"
//       />

//       <div className="overflow-hidden rounded-[28px] border border-slate-200/90 bg-white/95 p-5 shadow-[0_18px_45px_-22px_rgba(15,23,42,0.18)] backdrop-blur">
//         {/* Compact framed portrait */}
//         <div className="relative mx-auto w-fit">
//           <div className="rounded-full bg-gradient-to-br from-brand-600/35 via-brand-100 to-slate-200 p-[3px] shadow-sm">
//             <div className="rounded-full bg-white p-[3px]">
//               <div className="relative flex h-36 w-36 items-center justify-center overflow-hidden rounded-full bg-gradient-to-br from-brand-50 via-white to-brand-100/70 sm:h-40 sm:w-40">
//                 {photoUrl ? (
//                   <Image
//                     src={photoUrl}
//                     alt={`Foto profil ${site.name}`}
//                     fill
//                     unoptimized
//                     sizes="160px"
//                     className="object-cover"
//                   />
//                 ) : (
//                   <div
//                     role="img"
//                     aria-label={`Foto profil ${site.name}`}
//                     className="flex h-full w-full flex-col items-center justify-center"
//                   >
//                     <span className="text-4xl font-extrabold tracking-tight text-brand-600/85">
//                       {getInitials(site.name)}
//                     </span>
//                     <span className="mt-1 text-[10px] font-medium uppercase tracking-widest text-slate-400">
//                       Malang, ID
//                     </span>
//                   </div>
//                 )}

//                 {uploading && (
//                   <div className="absolute inset-0 flex items-center justify-center bg-white/80 text-xs font-medium text-brand-600 backdrop-blur-[2px]">
//                     Mengunggah…
//                   </div>
//                 )}
//               </div>
//             </div>
//           </div>

//           <input
//             ref={inputRef}
//             type="file"
//             accept="image/jpeg,image/png,image/webp"
//             onChange={handleFileChange}
//             className="sr-only"
//             aria-label="Unggah foto profil"
//           />

//           <div className="absolute -bottom-1 -right-1 flex items-center gap-1">
//             <button
//               type="button"
//               onClick={() => inputRef.current?.click()}
//               disabled={uploading}
//               title={photoUrl ? "Ganti foto profil" : "Unggah foto profil"}
//               aria-label={photoUrl ? "Ganti foto profil" : "Unggah foto profil"}
//               className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-all hover:border-brand-600 hover:text-brand-600 disabled:opacity-50"
//             >
//               <CameraIcon width={14} height={14} />
//             </button>
//             {photoUrl && photoUrl.startsWith("/api/uploads/") && (
//               <button
//                 type="button"
//                 onClick={handleRemovePhoto}
//                 disabled={uploading}
//                 title="Hapus foto profil"
//                 aria-label="Hapus foto profil"
//                 className="flex h-8 w-8 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-400 shadow-sm transition-all hover:border-rose-500 hover:text-rose-600 disabled:opacity-50"
//               >
//                 <TrashIcon width={13} height={13} />
//               </button>
//             )}
//           </div>
//         </div>

//         {/* Identity inside card */}
//         <div className="mt-4 text-center">
//           <h2 className="text-base font-bold tracking-tight text-slate-900">
//             {site.name}
//           </h2>
//           <p className="mt-0.5 text-xs font-medium text-brand-600">
//             {site.role}
//           </p>
//         </div>

//         {error && (
//           <p className="mt-2 rounded-lg bg-rose-50 px-2.5 py-1.5 text-center text-[11px] font-medium text-rose-600">
//             {error}
//           </p>
//         )}

//         {/* Compact integrated stats */}
//         <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
//           {site.stats.map((s) => (
//             <div
//               key={s.label}
//               className="rounded-xl bg-slate-50/90 px-3 py-2.5 text-center"
//             >
//               <p className="text-xs font-semibold text-slate-900">{s.value}</p>
//               <p className="mt-0.5 text-[11px] text-slate-500">{s.label}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </div>
//   );
// }
