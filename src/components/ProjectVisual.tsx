import type { Project } from "@/types";

/**
 * Ilustrasi UI sebagai preview visual proyek.
 * Ganti dengan <Image src="/projects/nama.png" ... /> jika sudah punya screenshot asli.
 */
export default function ProjectVisual({ variant }: { variant: Project["visual"] }) {
  return (
    <div className="relative aspect-[16/10] overflow-hidden rounded-2xl bg-gradient-to-br from-brand-50 via-white to-slate-100 ring-1 ring-inset ring-slate-200/70">
      {variant === "dashboard" && (
        <div className="absolute inset-4 rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-brand-400" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
              <span className="h-2 w-2 rounded-full bg-slate-200" />
            </div>
            <span className="h-2 w-14 rounded-full bg-brand-100" />
          </div>
          <div className="mt-3 flex h-[54%] items-end gap-2">
            {[35, 55, 42, 74, 52, 86, 64, 95].map((h, i) => (
              <span
                key={i}
                style={{ height: `${h}%` }}
                className={`flex-1 rounded-t-md ${
                  i === 7 ? "bg-brand-600" : "bg-brand-600/45"
                }`}
              />
            ))}
          </div>
          <div className="mt-3 grid grid-cols-3 gap-2">
            <span className="h-2 rounded-full bg-slate-200" />
            <span className="h-2 rounded-full bg-slate-100" />
            <span className="h-2 rounded-full bg-brand-100" />
          </div>
        </div>
      )}

      {variant === "devices" && (
        <>
          <div className="absolute left-5 top-5 h-[78%] w-[64%] rounded-xl border border-slate-200/90 bg-white p-3.5 shadow-sm">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-brand-600" />
              <span className="h-2 w-1/3 rounded-full bg-brand-600/70" />
            </div>
            <div className="mt-3 grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="flex flex-col justify-between rounded-lg border border-slate-100 bg-slate-50 p-2"
                >
                  <span className="h-5 w-full rounded bg-slate-200/70" />
                  <span className="mt-1.5 h-1.5 w-2/3 rounded bg-slate-300/70" />
                </div>
              ))}
            </div>
          </div>
          <div className="absolute bottom-4 right-5 h-[72%] w-[26%] rounded-2xl border border-slate-200/90 bg-white p-2.5 shadow-md">
            <span className="mx-auto block h-1 w-6 rounded-full bg-slate-200" />
            <span className="mt-2.5 block h-9 rounded-lg bg-brand-50" />
            <span className="mt-2 block h-9 rounded-lg bg-slate-100" />
            <span className="mt-2 block h-4 rounded-full bg-brand-600/80" />
          </div>
        </>
      )}

      {variant === "table" && (
        <div className="absolute inset-4 rounded-xl border border-slate-200/90 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between">
            <span className="block h-2.5 w-1/4 rounded-full bg-brand-600/75" />
            <span className="block h-2 w-12 rounded-full bg-slate-200" />
          </div>
          <div className="mt-4 space-y-2.5">
            {[0, 1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="grid grid-cols-4 items-center gap-2 rounded-md bg-slate-50/80 px-2 py-1.5"
              >
                <span className="h-2 rounded-full bg-slate-300" />
                <span className="h-2 rounded-full bg-slate-200" />
                <span className="h-2 rounded-full bg-slate-200" />
                <span
                  className={`h-2 rounded-full ${
                    i % 2 ? "bg-brand-600/60" : "bg-slate-300"
                  }`}
                />
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
