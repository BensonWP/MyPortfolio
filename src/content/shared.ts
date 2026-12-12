import type { SharedProject, SharedProfile } from "./types";

// Values that are identical in every language live here, exactly once:
// identity, contact details, URLs, and image paths must never be duplicated
// per locale, or the two versions will drift apart.

export const sharedProfile: SharedProfile = {
  name: "Benson Wira Pambudi",
  initials: "Ben",
  email: "bensonwp301202@gmail.com",
  location: "Cirebon, Indonesia",
  socials: [{ label: "GitHub", href: "https://github.com/BensonWP" }],
};

export const portraitSrc = "/profile-placeholder.svg";

export const techStack = [
  "Flutter",
  "Dart",
  "Laravel",
  "PHP",
  "MySQL",
  "Tailwind CSS",
  "Firebase",
  "Supabase",
  "Drift / SQLite",
  "Riverpod",
  "REST API",
  "Git",
];

export const sharedProjects: SharedProject[] = [
  {
    slug: "arison",
    cover: "/projects/arison.webp",
    screens: [
      "/projects/screens/arison-catalog.webp",
      "/projects/screens/arison-detail.webp",
      "/projects/screens/arison-kasir.webp",
      "/projects/screens/arison-owner.webp",
    ],
    tags: ["Flutter", "Firebase", "Supabase"],
    year: "2026",
    links: { repo: "https://github.com/BensonWP/ArisonApp" },
  },
  {
    slug: "myduit",
    cover: "/projects/myduit.webp",
    screens: [
      "/projects/screens/myduit-home.webp",
      "/projects/screens/myduit-add.webp",
      "/projects/screens/myduit-history.webp",
      "/projects/screens/myduit-bills.webp",
    ],
    tags: ["Flutter", "Drift", "Riverpod"],
    year: "2026",
    links: { repo: "https://github.com/BensonWP/MyDuit" },
  },
  {
    slug: "mykendaraan",
    cover: "/projects/mykendaraan.webp",
    screens: [
      "/projects/screens/motor-home.webp",
      "/projects/screens/motor-fuel.webp",
      "/projects/screens/motor-history.webp",
      "/projects/screens/motor-stats.webp",
    ],
    tags: ["Flutter", "Drift", "Riverpod"],
    year: "2026",
  },
];
