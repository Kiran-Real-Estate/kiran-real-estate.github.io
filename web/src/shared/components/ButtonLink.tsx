import type { AnchorHTMLAttributes, ReactNode } from "react";

type Variant = "marigold" | "ocean" | "outlineDark";
type Size = "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  marigold: "btn-shine bg-marigold-500 text-ocean-950 shadow-[0_10px_24px_-10px_rgb(217_140_6/0.8)] hover:bg-marigold-400",
  ocean: "btn-shine bg-ocean-700 text-white shadow-[0_10px_24px_-10px_rgb(22_102_197/0.8)] hover:bg-ocean-800",
  outlineDark: "bg-white/70 text-ocean-900 ring-1 ring-inset ring-ocean-800/25 backdrop-blur hover:bg-white",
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
      className={`inline-flex items-center justify-center gap-2.5 rounded-full font-semibold transition duration-200 hover:-translate-y-0.5 active:translate-y-0 ${VARIANTS[variant]} ${SIZES[size]} ${className}`}
    >
      {icon}
      {children}
    </a>
  );
}
