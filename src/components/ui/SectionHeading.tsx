import { cn } from "@/lib/cn";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className,
}: {
  eyebrow?: string;
  title?: string;
  description?: string;
  align?: "left" | "center";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex flex-col gap-3",
        align === "center" && "items-center text-center",
        className,
      )}
    >
      {eyebrow && (
        <span className="text-sm font-bold tracking-widest text-brand-red">
          {eyebrow}
        </span>
      )}
      {title && (
        <h2 className="text-2xl font-extrabold text-brand-black sm:text-3xl">
          {title}
        </h2>
      )}
      {description && (
        <p
          className={cn(
            "max-w-2xl text-sm text-brand-gray-600",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
