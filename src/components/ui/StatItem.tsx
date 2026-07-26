import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/cn";
import { CountUp } from "./CountUp";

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
    <div
      className={cn(
        "flex flex-col items-center gap-2 text-center lg:flex-row lg:justify-center lg:gap-5 lg:text-left",
        className,
      )}
    >
      <Icon className="size-8 shrink-0 text-brand-black" strokeWidth={1.75} />
      <div className="flex flex-col items-center lg:items-start">
        <span className="text-lg font-extrabold leading-tight text-brand-red">
          <CountUp value={value} />
        </span>
        <span className="text-sm leading-tight text-brand-black">{label}</span>
      </div>
    </div>
  );
}
