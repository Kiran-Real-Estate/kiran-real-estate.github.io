import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "marigold" | "canopy" | "outlineLight" | "outlineDark";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  marigold: "bg-marigold-500 text-canopy-950 hover:bg-marigold-400",
  canopy: "bg-canopy-800 text-white hover:bg-canopy-700",
  outlineLight: "text-white ring-1 ring-inset ring-white/35 hover:bg-white/10",
  outlineDark: "text-canopy-900 ring-1 ring-inset ring-canopy-800/30 hover:bg-canopy-800/5",
};

const SIZES: Record<Size, string> = {
  md: "h-11 px-5 text-[0.95rem]",
  lg: "h-14 px-7 text-lg",
};

type Props = AnchorHTMLAttributes<HTMLAnchorElement> & {
  variant?: Variant;
  size?: Size;
  icon?: ReactNode;
  /** Opens in a new tab with safe rel attributes. */
  external?: boolean;
};

export function ButtonLink({
  variant = "marigold",
  size = "md",
  icon,
  external = false,
  className = "",
  children,
  ...rest
}: Props) {
  return (
    <a
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      {...rest}
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition-colors ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {icon}
      {children}
    </a>
  );
}
