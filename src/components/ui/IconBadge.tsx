import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export function IconBadge({
  icon: Icon,
  variant = "light",
  className,
}: {
  icon: LucideIcon;
  variant?: "light" | "dark";
  className?: string;
}) {
  return (
    <div
      className={cn(
        "flex size-12 shrink-0 items-center justify-center rounded-full border",
        variant === "light"
          ? "border-brand-gray-200 text-brand-red"
          : "border-white/20 text-brand-red",
        className,
      )}
    >
      <Icon className="size-5" strokeWidth={1.75} />
    </div>
  );
}
