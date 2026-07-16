import type { LucideIcon } from "lucide-react";
import { IconBadge } from "./IconBadge";

export function AdvantageItem({
  icon,
  title,
  description,
}: {
  icon: LucideIcon;
  title: string;
  description: string;
}) {
  return (
    <div className="flex flex-col items-center gap-3 text-center">
      <IconBadge icon={icon} variant="dark" />
      <span className="text-sm font-bold tracking-wide text-white">
        {title}
      </span>
      <p className="text-sm text-white/60">{description}</p>
    </div>
  );
}
