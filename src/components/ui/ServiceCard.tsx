import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { IconBadge } from "./IconBadge";

type PhotoVariant = {
  variant: "photo";
  title: string;
  description: string;
  image: string;
};

type IconVariant = {
  variant: "icon";
  title: string;
  description: string;
  icon: LucideIcon;
};

export function ServiceCard(props: PhotoVariant | IconVariant) {
  if (props.variant === "photo") {
    return (
      <div className="group flex flex-col overflow-hidden border border-brand-gray-200 transition-shadow duration-300 hover:shadow-lg">
        <div className="relative aspect-video w-full overflow-hidden bg-brand-gray-100">
          <Image
            src={props.image}
            alt={props.title}
            fill
            sizes="(min-width: 1024px) 20vw, 100vw"
            className="object-cover transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:scale-105"
          />
        </div>
        <div className="flex flex-col gap-2 p-5">
          <span className="text-sm font-bold text-brand-black">
            {props.title}
          </span>
          <p className="text-sm text-brand-gray-600">{props.description}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="group flex flex-col gap-4 border border-brand-gray-200 p-6 transition-shadow duration-300 hover:shadow-lg">
      <IconBadge
        icon={props.icon}
        className="transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:scale-110"
      />
      <span className="text-sm font-bold text-brand-black">
        {props.title}
      </span>
      <p className="text-sm text-brand-gray-600">{props.description}</p>
    </div>
  );
}
