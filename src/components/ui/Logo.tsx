import Image from "next/image";
import { cn } from "@/lib/cn";

export function Logo({
  variant = "light",
  className,
}: {
  variant?: "light" | "dark";
  className?: string;
}) {
  if (variant === "dark") {
    return (
      <Image
        src="/images/logo/logo-alfomet-dark-bg.png"
        alt="Alfomet Alüminyum"
        width={1200}
        height={480}
        className={className ? cn(className) : "h-10 w-auto"}
        priority
      />
    );
  }

  return (
    <Image
      src="/images/logo/logo-alfomet.png"
      alt="Alfomet Alüminyum"
      width={900}
      height={378}
      className={className ? cn(className) : "h-10 w-auto"}
      priority
    />
  );
}
