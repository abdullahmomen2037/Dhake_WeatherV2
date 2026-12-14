import { FileText, House } from "lucide-react";

export const navItems = [
  { href: "/", labelKey: "nav.home", icon: House },
  { href: "/about", labelKey: "nav.about", icon: FileText }
] as const;
