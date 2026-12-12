import { useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Github } from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { getAdjacentProjects } from "../content";
import { sharedProfile } from "../content/shared";
import { fill } from "../i18n/copy";
import { useLocale } from "../i18n/LocaleProvider";
import NotFound from "./NotFound";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
};

export default function ProjectDetail() {
  const { slug } = useParams();
  const { copy, content, locale } = useLocale();
  const index = content.projects.findIndex((project) => project.slug === slug);
  const project = content.projects[index];

  useEffect(() => {
    if (project) {
      document.title = `${project.title} | ${sharedProfile.name}`;
    }
  }, [project]);

  if (!project) {
    return <NotFound />;
  }

  const detail = project.detail;
  const { previous, next } = getAdjacentProjects(locale, project.slug);
  const statusLabel = project.statusLabel;
  const leadScreen = detail.screens[0];
  const sections = copy.detail.sections;

  const storySections = [
    {
      eyebrow: sections.problemEyebrow,
      title: sections.problemTitle,
      paragraphs: detail.problem,
    },
    {
      eyebrow: sections.approachEyebrow,
      title: sections.approachTitle,
      paragraphs: detail.approach,
    },
  ];

  return (
    <div>
      <section data-tone="on-primary" className="bg-primary text-white">
        <div className="mx-auto w-full max-w-6xl px-5 pb-28 pt-32 sm:px-8 sm:pt-36">
          <motion.nav
            aria-label={copy.detail.breadcrumbAria}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
          >
            <ol className="flex flex-wrap items-center gap-x-2 text-sm">
              <li>
                <Link
                  to="/"
                  className="inline-flex min-h-11 items-center text-white underline-offset-4 transition-colors hover:underline"
                >
                  {copy.detail.breadcrumbHome}
                </Link>
              </li>
              <li aria-hidden="true" className="text-white">
                /
              </li>
              <li>
                <Link
                  to="/#projects"
                  className="inline-flex min-h-11 items-center text-white underline-offset-4 transition-colors hover:underline"
                >
                  {copy.detail.breadcrumbProjects}
                </Link>
              </li>
              <li aria-hidden="true" className="text-white">
                /
              </li>
              <li
                aria-current="page"
                className="max-w-40 truncate font-medium text-white sm:max-w-none"
              >
                {project.title}
              </li>
            </ol>
          </motion.nav>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.05 }}
            className="mt-8 text-[11px] font-semibold uppercase tracking-[0.22em] text-white"
          >
            {copy.detail.projectWord} {String(index + 1).padStart(2, "0")} / {project.year}
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.1 }}
            className="mt-4 max-w-3xl text-balance font-serif text-4xl italic leading-[1.08] sm:text-6xl"
          >
            {project.title}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.18 }}
            className="mt-6 max-w-2xl text-base leading-relaxed text-white sm:text-lg"
          >
            {project.summary}
          </motion.p>

          <motion.ul
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.24 }}
            className="mt-6 flex flex-wrap gap-2"
            aria-label={copy.detail.technologiesLabel}
          >
            {project.tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-white/40 bg-black/10 px-3.5 py-1.5 text-xs font-medium text-white"
              >
                {tag}
              </li>
            ))}
          </motion.ul>

          <motion.dl
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.3 }}
            className="mt-9 grid max-w-3xl gap-3 sm:grid-cols-3"
          >
            <div className="rounded-2xl border border-white/40 bg-black/10 px-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                {copy.detail.roleLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                {project.role}
              </dd>
            </div>
            <div className="rounded-2xl border border-white/40 bg-black/10 px-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                {copy.detail.timelineLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                {detail.timeline}
              </dd>
            </div>
            <div className="rounded-2xl border border-white/40 bg-black/10 px-4 py-3">
              <dt className="text-[11px] font-semibold uppercase tracking-[0.18em] text-white">
                {copy.detail.statusLabel}
              </dt>
              <dd className="mt-1 text-sm font-semibold text-white">
                {statusLabel}
              </dd>
            </div>
          </motion.dl>

          {project.links?.live || project.links?.repo ? (
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.36 }}
              className="mt-9 flex flex-wrap gap-3"
            >
              {project.links.live && (
                <a
                  href={project.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-7 text-sm font-semibold text-primary transition-colors hover:bg-primary-strong hover:text-white"
                >
                  {copy.detail.liveButton}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
              {project.links.repo && (
                <a
                  href={project.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/60 bg-black/10 px-7 text-sm font-semibold text-white transition-colors hover:bg-black/20"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  {copy.detail.repoButton}
                </a>
              )}
            </motion.div>
          ) : null}
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.figure
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="relative z-10 -mt-20 overflow-hidden rounded-3xl border border-border bg-surface shadow-[0_24px_60px_-30px_rgba(11,127,119,0.45)]"
        >
          <img
            src={project.cover}
            alt={fill(copy.detail.coverAlt, { title: project.title })}
            width={800}
            height={600}
            className="aspect-[16/10] w-full object-cover"
          />
        </motion.figure>
      </div>

      <section className="py-20 sm:py-24" aria-labelledby="detail-features">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
            <p className="eyebrow">{sections.featuresEyebrow}</p>
            <h2
              id="detail-features"
              className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {sections.featuresTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {sections.featuresLead}
            </p>
          </motion.div>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2">
            {detail.features.map((feature, featureIndex) => (
              <motion.li
                key={feature.title}
                {...fadeUp}
                transition={{ duration: 0.55, delay: featureIndex * 0.06 }}
                className="card-surface rounded-3xl p-6 sm:p-7"
              >
                <span className="font-serif text-xl italic text-accent-text">
                  {String(featureIndex + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-lg font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      <section className="bg-primary-soft py-20 sm:py-24" aria-labelledby="detail-built">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-10 px-5 sm:px-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          {leadScreen && (
            <motion.figure
              {...fadeUp}
              transition={{ duration: 0.65 }}
              className="mx-auto w-full max-w-xs rounded-[2rem] border border-border bg-surface p-3 shadow-sm sm:max-w-sm lg:mx-0"
            >
              <img
                src={leadScreen.src}
                alt={leadScreen.alt}
                width={720}
                height={1510}
                loading="lazy"
                className="aspect-[72/151] w-full rounded-[1.5rem] object-cover"
              />
              <figcaption className="px-2 pb-2 pt-3 text-center text-sm text-muted-foreground">
                {leadScreen.caption}
              </figcaption>
            </motion.figure>
          )}

          <motion.div {...fadeUp} transition={{ duration: 0.65, delay: 0.08 }}>
            <p className="eyebrow">{sections.builtEyebrow}</p>
            <h2
              id="detail-built"
              className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {sections.builtTitle}
            </h2>
            <ul className="mt-8 space-y-6">
              {detail.highlights.map((highlight) => (
                <li key={highlight.title} className="flex gap-4">
                  <span
                    aria-hidden="true"
                    className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-primary text-white"
                  >
                    <Check className="h-4 w-4" />
                  </span>
                  <div>
                    <h3 className="font-semibold">{highlight.title}</h3>
                    <p className="mt-1.5 max-w-xl text-sm leading-relaxed text-muted-foreground">
                      {highlight.description}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="py-20 sm:py-24" aria-label="Problem and approach">
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          {storySections.map((story, storyIndex) => (
            <motion.article
              key={story.title}
              {...fadeUp}
              transition={{ duration: 0.6 }}
              className={`grid gap-5 border-t border-border py-12 lg:grid-cols-[0.35fr_0.65fr] lg:gap-10 ${
                storyIndex === 0 ? "border-t-0 pt-0" : ""
              } ${storyIndex === storySections.length - 1 ? "pb-0" : ""}`}
            >
              <div>
                <p className="eyebrow">{story.eyebrow}</p>
                <h2 className="mt-3 font-serif text-2xl italic leading-snug sm:text-3xl">
                  {story.title}
                </h2>
              </div>
              <div className="max-w-2xl space-y-4">
                {story.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="text-base leading-relaxed text-muted-foreground"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </motion.article>
          ))}
        </div>
      </section>

      <section
        className="border-t border-border py-20 sm:py-24"
        aria-labelledby="detail-outcome"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
            <p className="eyebrow">{sections.outcomeEyebrow}</p>
            <h2
              id="detail-outcome"
              className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {sections.outcomeTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {sections.outcomeLead}
            </p>
          </motion.div>

          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {detail.outcome.map((item, itemIndex) => (
              <motion.li
                key={item.title}
                {...fadeUp}
                transition={{ duration: 0.55, delay: itemIndex * 0.06 }}
                className="card-surface rounded-3xl p-6 sm:p-7"
              >
                <span
                  aria-hidden="true"
                  className="grid h-9 w-9 place-items-center rounded-full bg-primary text-white"
                >
                  <Check className="h-4 w-4" />
                </span>
                <h3 className="mt-4 text-lg font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </motion.li>
            ))}
          </ul>

          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55 }}
            className="mt-16"
          >
            <p className="eyebrow">{sections.lessonsEyebrow}</p>
            <h2 className="mt-3 font-serif text-2xl italic leading-snug sm:text-3xl">
              {sections.lessonsTitle}
            </h2>
          </motion.div>

          <ul className="mt-8 border-t border-border">
            {detail.lessons.map((lesson, lessonIndex) => (
              <motion.li
                key={lesson}
                {...fadeUp}
                transition={{ duration: 0.5, delay: lessonIndex * 0.05 }}
                className="grid gap-2 border-b border-border py-5 sm:grid-cols-[3rem_1fr] sm:gap-6"
              >
                <span className="font-serif text-sm italic text-accent-text">
                  {String(lessonIndex + 1).padStart(2, "0")}
                </span>
                <p className="max-w-3xl text-sm leading-relaxed text-muted-foreground sm:text-base">
                  {lesson}
                </p>
              </motion.li>
            ))}
          </ul>
        </div>
      </section>

      <section
        className="border-t border-border bg-surface/60 py-20 sm:py-24"
        aria-labelledby="detail-preview"
      >
        <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
          <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
            <p className="eyebrow">{sections.previewEyebrow}</p>
            <h2
              id="detail-preview"
              className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {sections.previewTitle}
            </h2>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
              {sections.previewLead}
            </p>
          </motion.div>

          <div className="mt-10 grid grid-cols-2 gap-5 lg:grid-cols-4">
            {detail.screens.map((screen, screenIndex) => (
              <motion.figure
                key={screen.src}
                {...fadeUp}
                transition={{ duration: 0.55, delay: screenIndex * 0.07 }}
              >
                <div className="overflow-hidden rounded-3xl border border-border bg-surface p-2">
                  <img
                    src={screen.src}
                    alt={screen.alt}
                    width={720}
                    height={1510}
                    loading="lazy"
                    className="aspect-[72/151] w-full rounded-2xl object-cover transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
                <figcaption className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {screen.caption}
                </figcaption>
              </motion.figure>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto w-full max-w-6xl px-5 py-14 sm:px-8">
        <motion.nav
          {...fadeUp}
          transition={{ duration: 0.55 }}
          aria-label={copy.detail.navAria}
          className="grid gap-5 sm:grid-cols-2"
        >
          <Link
            to={`/projects/${previous.slug}`}
            aria-label={fill(copy.detail.previousAria, { title: previous.title })}
            className="group flex items-center gap-5 rounded-3xl border border-border bg-surface px-6 py-7 transition-colors hover:border-primary/50 sm:px-8"
          >
            <ArrowLeft
              className="h-6 w-6 shrink-0 text-accent-text transition-transform duration-300 group-hover:-translate-x-1.5"
              aria-hidden="true"
            />
            <span className="min-w-0">
              <span className="eyebrow">{copy.detail.previousLabel}</span>
              <span className="mt-2 block truncate font-serif text-2xl italic leading-snug transition-colors group-hover:text-accent-text sm:text-3xl">
                {previous.title}
              </span>
            </span>
          </Link>
          <Link
            to={`/projects/${next.slug}`}
            aria-label={fill(copy.detail.nextAria, { title: next.title })}
            className="group flex items-center justify-end gap-5 rounded-3xl border border-border bg-surface px-6 py-7 text-right transition-colors hover:border-primary/50 sm:px-8"
          >
            <span className="min-w-0">
              <span className="eyebrow">{copy.detail.nextLabel}</span>
              <span className="mt-2 block truncate font-serif text-2xl italic leading-snug transition-colors group-hover:text-accent-text sm:text-3xl">
                {next.title}
              </span>
            </span>
            <ArrowRight
              className="h-6 w-6 shrink-0 text-accent-text transition-transform duration-300 group-hover:translate-x-1.5"
              aria-hidden="true"
            />
          </Link>
        </motion.nav>
      </div>

      <section data-tone="on-primary" className="bg-primary py-16 text-white sm:py-20">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between">
          <motion.div {...fadeUp} transition={{ duration: 0.55 }}>
            <h2 className="text-balance font-serif text-3xl italic leading-tight sm:text-4xl">
              {copy.detail.closingHeading}
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-white sm:text-base">
              {copy.detail.closingBody}
            </p>
          </motion.div>
          <motion.div
            {...fadeUp}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="flex flex-wrap gap-3"
          >
            <Link
              to="/#projects"
              className="inline-flex min-h-12 items-center rounded-full bg-white px-7 text-sm font-semibold text-primary transition-colors hover:bg-primary-strong hover:text-white"
            >
              {copy.detail.backToProjects}
            </Link>
            <Link
              to="/#contact"
              className="inline-flex min-h-12 items-center rounded-full border border-white/60 bg-black/10 px-7 text-sm font-semibold text-white transition-colors hover:bg-black/20"
            >
              {copy.detail.talkButton}
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
