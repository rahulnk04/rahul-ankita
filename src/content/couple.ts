import type { CoupleStoryMilestone, PersonProfile } from "./types";

export const COUPLE_PROFILES: Record<"groom" | "bride", PersonProfile> = {
  groom: {
    id: "rahul",
    name: "Sri Rahul",
    nickname: "Lucky",
    side: "groom",
    roleTitle: "The Groom",
    profession:
      "Senior Lead Consultant & React/Next.js Engineer — TCS | Optum (UHG), Bhubaneswar",
    photoUrl:
      "/images/couple/rahul-ranjan-nayak-lucky-tcs-sapient-uhg-groom.webp",
  },
  bride: {
    id: "ankita",
    name: "Srimati Ankita",
    nickname: "Pooja",
    side: "bride",
    roleTitle: "The Bride",
    profession:
      "Teacher (Sanskrit, English & Science) — Greenland Public School, Mangalpur, Jajpur",
    photoUrl:
      "/images/couple/ankita-behera-pooja-greenland-bride-portrait.webp",
  },
};

export const STORY_MILESTONES: CoupleStoryMilestone[] = [
  {
    id: "engagement",
    title: "The Engagement",
    dateLabel: "10 December 2026",
    description:
      "Celebrated with both families at Prakash Mandap and Conference Hall, Odisha.",
  },
  {
    id: "story-pending",
    title: "Our Journey Together",
    dateLabel: "Pending",
    description:
      "Additional story milestones and photographs will be added with family approval.",
    isPending: true,
  },
];
