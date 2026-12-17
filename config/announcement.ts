export type AnnouncementConfig = {
  enabled: boolean;
  message: string;
  actionLabel: string;
  href: string;
};

export const announcement: AnnouncementConfig = {
  enabled: true,
  message: "Free live masterclass · Will AI take my job even if I learn AI? · Sat 19 Dec, 7 PM IST · 3 hours",
  actionLabel: "Register free →",
  href: "https://learn.sanjaynegi.in/l/adff39aacd"
} as const;
