export type NavItem = {
  label: string;
  /** Section id on the landing page. */
  href: `#${string}`;
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Services", href: "#services" },
  { label: "How it works", href: "#process" },
  { label: "Areas", href: "#areas" },
  { label: "Reviews", href: "#reviews" },
  { label: "Contact", href: "#contact" },
];
