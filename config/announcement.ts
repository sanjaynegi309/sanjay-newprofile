export type AnnouncementConfig = {
  enabled: boolean;
  message: string;
  mobileMessage: string;
  actionLabel: string;
  href: string;
};

export const announcement: AnnouncementConfig = {
  enabled: true,
  message: "Free live AI sessions and first news of new cohorts · Join The Free AI Builder's Circle",
  mobileMessage: "Free AI sessions and course news · Join the free Circle →",
  actionLabel: "Join free →",
  href: "https://learn.sanjaynegi.in/l/adff39aacd"
} as const;
