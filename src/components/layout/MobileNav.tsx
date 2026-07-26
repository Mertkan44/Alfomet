"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/cn";
import type { NavItem } from "./Nav";

export function MobileNav({ items }: { items: NavItem[] }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="xl:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="relative flex size-9 items-center justify-center text-brand-black"
      >
        <Menu
          className={cn(
            "absolute inset-0 m-auto size-6 transition-all duration-300 ease-[var(--ease-smooth)]",
            open ? "rotate-45 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100",
          )}
        />
        <X
          className={cn(
            "absolute inset-0 m-auto size-6 transition-all duration-300 ease-[var(--ease-smooth)]",
            open ? "rotate-0 scale-100 opacity-100" : "-rotate-45 scale-75 opacity-0",
          )}
        />
      </button>

      <div
        aria-hidden={!open}
        className={cn(
          "absolute inset-x-0 top-full z-40 flex origin-top flex-col gap-1 border-t border-brand-gray-200 bg-white px-6 py-4 shadow-lg transition-all duration-300 ease-[var(--ease-smooth)]",
          open
            ? "pointer-events-auto translate-y-0 opacity-100 blur-0"
            : "pointer-events-none -translate-y-1 opacity-0 blur-[4px]",
        )}
      >
        {items.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            onClick={() => setOpen(false)}
            className="py-2.5 text-sm font-bold tracking-wide text-brand-black"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
