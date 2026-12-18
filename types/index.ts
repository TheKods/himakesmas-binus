export interface NavItem {
  label: string;
  href: string;
}

export interface OrganizationStatus {
  isVerified: boolean;
  label: string;
  disclaimer: string;
}

export interface TimelineItem {
  period: string;
  title: string;
  description: string;
  note?: string;
}

export interface CoreValue {
  title: string;
  description: string;
  icon: "shield" | "book" | "users" | "heart" | "compass" | "sparkles";
}

export interface OrganizationMember {
  id: string;
  name: string;
  role: string;
  division: string;
  tier: "executive" | "core" | "division";
  period: string;
  description: string;
  image: string;
  initials: string;
  vacant?: boolean;
}

export type ArticleCategory =
  | "Public Health"
  | "Education"
  | "Research"
  | "Community Service"
  | "Organization News";

export interface Article {
  slug: string;
  title: string;
  category: ArticleCategory;
  publishedAt: string;
  readTime: string;
  author: string;
  summary: string;
  thumbnail: string;
  thumbnailAlt: string;
  featured?: boolean;
  isSample: boolean;
  sampleLabel: string;
  externalUrl: string;
  externalLabel: string;
  content: string[];
}

export type ActivityStatus = "upcoming" | "past";

export interface ActivityAgendaItem {
  time: string;
  session: string;
  detail: string;
}

export interface Activity {
  slug: string;
  title: string;
  status: ActivityStatus;
  statusBadge: string;
  category: string;
  dateLabel: string;
  locationLabel: string;
  summary: string;
  description: string;
  image: string;
  imageAlt: string;
  isIllustration: boolean;
  agenda: ActivityAgendaItem[];
  documentationNote: string;
  externalUrl: string;
  externalLabel: string;
}

export type GalleryCategory =
  | "Kegiatan Organisasi"
  | "Seminar"
  | "Edukasi Kesehatan"
  | "Dokumentasi Pengurus"
  | "Kegiatan Sosial"
  | "Kegiatan Akademik";

export interface GalleryItem {
  id: string;
  title: string;
  category: GalleryCategory;
  caption: string;
  image: string;
  alt: string;
  label: string;
  externalUrl: string;
  externalLabel: string;
}
