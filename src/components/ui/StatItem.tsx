import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";

export function StatItem({
  icon,
  value,
  label,
  className,
}: {
  icon: LucideIcon;
  value: string;
  label: string;
  className?: string;
}) {
  const Icon = icon;

  return (
    <div className={cn("flex items-center gap-5 lg:justify-center", className)}>
      <Icon className="size-8 shrink-0 text-brand-black" strokeWidth={1.75} />
      <div className="flex flex-col">
        <span className="text-lg font-extrabold leading-tight text-brand-red">
          {value}
        </span>
        <span className="text-sm leading-tight text-brand-black">{label}</span>
      </div>
    </div>
  );
}
