export type BrandConfig = {
  name: string;
  legalName: string;
  tagline: string;
  description: string;
  logo: {
    text: string;
    mark: string;
    horizontal: string;
  };
  mentor: { name: string; role: string };
  voice: {
    adjectives: string[];
  };
};

export const brand: BrandConfig = {
  name: "SkillUp with Sanjay",
  legalName: "Deep Skills Network",
  tagline: "Mentor-led AI education for modern teams",
  description:
    "Deep Skills Network helps professionals and organizations build useful AI skills through structured programs, workshops, and hands-on learning.",
  logo: {
    text: "Deep Skills Network",
    mark: "/logo.png",
    horizontal: "/logo-horizontal.png"
  },
  mentor: { name: "Sanjay Negi", role: "AI mentor" },
  voice: {
    adjectives: ["professional", "practical", "clear", "engineering-first"]
  }
} as const;
