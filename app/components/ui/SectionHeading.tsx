type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment = align === "center" ? "text-center items-center" : "text-left";

  return (
    <div className={`flex flex-col gap-4 ${alignment}`}>
      <span className="text-xs font-semibold uppercase tracking-[0.4em] text-sky-300">
        {eyebrow}
      </span>
      <h2 className="font-mono text-3xl font-semibold uppercase tracking-[0.08em] text-white md:text-5xl">
        {title}
      </h2>
      {description ? (
        <p className="max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
