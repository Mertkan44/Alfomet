import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Link } from "@/i18n/navigation";

export function ProductCard({
  title,
  slug,
  image,
  viewDetailsLabel,
}: {
  title: string;
  slug: string;
  image: string;
  viewDetailsLabel: string;
}) {
  return (
    <Link
      href={`/urunler/${slug}`}
      className="group flex flex-col overflow-hidden border border-brand-gray-200 transition-shadow hover:shadow-lg"
    >
      <div className="relative aspect-square w-full overflow-hidden bg-brand-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          sizes="(min-width: 1024px) 16vw, 45vw"
          className="object-cover transition-transform duration-300 ease-[var(--ease-smooth)] group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col gap-3 p-5">
        <span className="text-sm font-bold tracking-wide text-brand-black">
          {title}
        </span>
        <span className="mt-auto inline-flex items-center gap-1.5 text-xs font-semibold text-brand-red">
          {viewDetailsLabel}
          <ArrowRight className="size-3.5 transition-transform group-hover:translate-x-0.5" />
        </span>
      </div>
    </Link>
  );
}
