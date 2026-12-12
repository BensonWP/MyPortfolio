import { en } from "./en";
import { id } from "./id";
import { sharedProfile, sharedProjects } from "./shared";
import type { Locale, LocaleContent, Project, SiteContent } from "./types";

const locales: Record<Locale, LocaleContent> = { en, id };

export function getContent(locale: Locale): SiteContent {
  const localized = locales[locale];

  const projects: Project[] = sharedProjects.flatMap((shared) => {
    const local = localized.projects.find(
      (project) => project.slug === shared.slug,
    );
    if (!local) return [];

    return [
      {
        slug: shared.slug,
        cover: shared.cover,
        screens: shared.screens,
        tags: shared.tags,
        year: shared.year,
        links: shared.links,
        title: local.title,
        summary: local.summary,
        role: local.role,
        statusLabel: local.statusLabel,
        detail: {
          timeline: local.detail.timeline,
          problem: local.detail.problem,
          approach: local.detail.approach,
          outcome: local.detail.outcome,
          lessons: local.detail.lessons,
          features: local.detail.features,
          highlights: local.detail.highlights,
          screens: shared.screens.map((src, screenIndex) => ({
            src,
            caption: local.detail.screenTexts[screenIndex]?.caption ?? "",
            alt: local.detail.screenTexts[screenIndex]?.alt ?? "",
          })),
        },
      },
    ];
  });

  return {
    profile: { ...sharedProfile, ...localized.profile },
    about: localized.about,
    projects,
    experience: localized.experience,
  };
}

export type AdjacentProjects = {
  previous: Project;
  next: Project;
};

export function getAdjacentProjects(
  locale: Locale,
  slug: string,
): AdjacentProjects {
  const { projects } = getContent(locale);
  const index = projects.findIndex((project) => project.slug === slug);
  const current = index === -1 ? 0 : index;
  const previous =
    projects[(current - 1 + projects.length) % projects.length];
  const next = projects[(current + 1) % projects.length];
  return { previous, next };
}
