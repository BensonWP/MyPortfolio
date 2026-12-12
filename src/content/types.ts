export type Locale = "en" | "id";

export type ProjectFeature = {
  title: string;
  description: string;
};

export type ProjectScreen = {
  src: string;
  caption: string;
  alt: string;
};

export type ProjectScreenText = {
  caption: string;
  alt: string;
};

export type ProjectLinks = {
  repo?: string;
  live?: string;
};

export type SharedProject = {
  slug: string;
  cover: string;
  screens: string[];
  tags: string[];
  year: string;
  links?: ProjectLinks;
};

export type LocalizedProjectDetail = {
  timeline: string;
  problem: string[];
  approach: string[];
  outcome: ProjectFeature[];
  lessons: string[];
  features: ProjectFeature[];
  highlights: ProjectFeature[];
  screenTexts: ProjectScreenText[];
};

export type LocalizedProject = {
  slug: string;
  title: string;
  summary: string;
  role: string;
  statusLabel: string;
  detail: LocalizedProjectDetail;
};

export type ResolvedProjectDetail = Omit<
  LocalizedProjectDetail,
  "screenTexts"
> & {
  screens: ProjectScreen[];
};

export type Project = SharedProject &
  Omit<LocalizedProject, "slug" | "detail"> & {
    detail: ResolvedProjectDetail;
  };

export type Headline = {
  lead: string;
  accent: string;
  close: string;
};

export type LocalizedProfile = {
  roles: string[];
  headline: Headline;
  intro: string;
  availability: string;
};

export type SharedProfile = {
  name: string;
  initials: string;
  email: string;
  location: string;
  socials: { label: string; href: string }[];
};

export type Profile = SharedProfile & LocalizedProfile;

export type Fact = {
  label: string;
  value: string;
};

export type Service = {
  title: string;
  text: string;
};

export type AboutContent = {
  heading: { lead: string; accent: string };
  lead: string;
  paragraphs: string[];
  services: Service[];
  facts: Fact[];
};

export type ExperienceItem = {
  role: string;
  company: string;
  period: string;
  summary: string;
  skills: string[];
  tag?: string;
};

export type LocaleContent = {
  profile: LocalizedProfile;
  about: AboutContent;
  projects: LocalizedProject[];
  experience: ExperienceItem[];
};

export type SiteContent = {
  profile: Profile;
  about: AboutContent;
  projects: Project[];
  experience: ExperienceItem[];
};
