import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import { Link } from "@/i18n/navigation";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "sm";

const baseClasses =
  "inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-semibold tracking-wide transition-[color,background-color,border-color,transform] duration-[180ms] ease-[var(--ease-smooth)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-red";

const variantClasses: Record<Variant, string> = {
  primary: "bg-brand-red text-white hover:bg-brand-red-dark",
  secondary:
    "border border-brand-black text-brand-black hover:bg-brand-black hover:text-white",
  ghost: "text-brand-black hover:text-brand-red",
};

const sizeClasses: Record<Size, string> = {
  md: "px-6 py-3.5",
  sm: "px-4 py-2.5 text-xs",
};

function buttonStyles({
  variant = "primary",
  size = "md",
}: {
  variant?: Variant;
  size?: Size;
}) {
  return cn(baseClasses, variantClasses[variant], sizeClasses[size]);
}

type ButtonVariants = {
  variant?: Variant;
  size?: Size;
};

type BaseProps = ButtonVariants & {
  children: React.ReactNode;
  className?: string;
  showArrow?: boolean;
};

type LinkProps = BaseProps & {
  href: string;
  external?: boolean;
  onClick?: never;
  type?: never;
  disabled?: never;
};

type ButtonElProps = BaseProps & {
  href?: never;
  external?: never;
  onClick?: () => void;
  type?: "button" | "submit";
  disabled?: boolean;
};

export function Button(props: LinkProps): React.ReactElement;
export function Button(props: ButtonElProps): React.ReactElement;
export function Button({
  children,
  className,
  variant,
  size,
  showArrow = true,
  href,
  external,
  onClick,
  type,
  disabled,
}: LinkProps | ButtonElProps) {
  const classes = cn(
    buttonStyles({ variant, size }),
    disabled && "opacity-50 pointer-events-none",
    className,
  );
  const arrow = showArrow && (
    <ArrowRight className="size-4" strokeWidth={2.5} />
  );

  if (href && external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={classes}>
        {children}
        {arrow}
      </a>
    );
  }

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
        {arrow}
      </Link>
    );
  }

  return (
    <button
      type={type ?? "button"}
      onClick={onClick}
      disabled={disabled}
      className={classes}
    >
      {children}
      {arrow}
    </button>
  );
}
