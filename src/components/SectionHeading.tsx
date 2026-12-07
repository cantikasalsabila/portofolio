interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  as?: "h1" | "h2";
}

export default function SectionHeading({
  eyebrow,
  title,
  description,
  as: Tag = "h2",
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <span className="inline-block rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-600">
        {eyebrow}
      </span>
      <Tag className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </Tag>
      {description && (
        <p className="mt-3 text-base leading-relaxed text-slate-600">
          {description}
        </p>
      )}
    </div>
  );
}
