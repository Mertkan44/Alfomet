"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";

type Direction = "up" | "left" | "right";

const hiddenByDirection: Record<Direction, string> = {
  up: "opacity-0 translate-y-[10px] blur-[4px]",
  left: "opacity-0 -translate-x-[10px] blur-[4px]",
  right: "opacity-0 translate-x-[10px] blur-[4px]",
};

export function Reveal({
  children,
  className,
  delay = 0,
  direction = "up",
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  direction?: Direction;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.15, rootMargin: "0px 0px -80px 0px" },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={cn(
        "transition-all duration-[600ms] ease-[var(--ease-smooth)]",
        visible
          ? "opacity-100 translate-x-0 translate-y-0 blur-0"
          : hiddenByDirection[direction],
        className,
      )}
      style={{ transitionDelay: visible ? `${delay}ms` : "0ms" }}
    >
      {children}
    </div>
  );
}
