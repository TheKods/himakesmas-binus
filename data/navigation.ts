import type { NavItem } from "@/types";

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Vision & Mission", href: "/vision-mission" },
  { label: "Organization Structure", href: "/organization" },
  { label: "Gallery", href: "/gallery" },
  { label: "News & Articles", href: "/news" },
  { label: "Activities", href: "/activities" },
  { label: "Contact Us", href: "/contact" },
];

export const footerNavigation = {
  organization: [
    { label: "About Us", href: "/about" },
    { label: "Vision & Mission", href: "/vision-mission" },
    { label: "Organization Structure", href: "/organization" },
    { label: "Contact Us", href: "/contact" },
  ],
  programs: [
    { label: "Activities", href: "/activities" },
    { label: "News & Articles", href: "/news" },
    { label: "Gallery", href: "/gallery" },
  ],
};
