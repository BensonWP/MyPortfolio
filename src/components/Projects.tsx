import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { fill } from "../i18n/copy";
import { useLocale } from "../i18n/LocaleProvider";

function StatusTag({ label }: { label: string }) {
  return (
    <span className="rounded-full border border-border bg-surface px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
      {label}
    </span>
  );
}

export default function Projects() {
  const { copy, content } = useLocale();
  const [featured, ...rest] = content.projects;

  return (
    <section id="projects" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              02 / {copy.sections.projects}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-4 text-balance text-3xl font-bold tracking-tight sm:text-4xl"
            >
              {copy.projects.heading}
            </motion.h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {copy.projects.lead}
          </p>
        </div>

        <article className="mt-12 grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65 }}
            className="overflow-hidden rounded-3xl border border-border bg-surface"
          >
            <Link
              to={`/projects/${featured.slug}`}
              aria-label={fill(copy.projects.caseStudyAria, {
                title: featured.title,
              })}
              className="group block"
            >
              <img
                src={featured.cover}
                alt={fill(copy.projects.coverAlt, { title: featured.title })}
                width={800}
                height={600}
                loading="lazy"
                className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
              />
            </Link>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.65, delay: 0.1 }}
          >
            <div className="flex items-center gap-3">
              <span className="text-xs text-muted-foreground">
                {featured.role}
              </span>
              <StatusTag label={featured.statusLabel} />
            </div>
            <h3 className="mt-4 font-serif text-3xl italic leading-snug sm:text-4xl">
              {featured.title}
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
              {featured.summary}
            </p>
            <ul className="mt-6 flex flex-wrap gap-2">
              {featured.tags.map((tag) => (
                <li
                  key={tag}
                  className="rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-accent-text"
                >
                  {tag}
                </li>
              ))}
            </ul>
            <Link
              to={`/projects/${featured.slug}`}
              className="group mt-7 inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-accent-text"
            >
              <span className="link-underline">{copy.projects.readCaseStudy}</span>
              <ArrowRight
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                aria-hidden="true"
              />
            </Link>
          </motion.div>
        </article>

        <div className="mt-14 grid gap-8 sm:grid-cols-2">
          {rest.map((project, index) => (
            <motion.article
              key={project.slug}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
            >
              <div className="overflow-hidden rounded-2xl border border-border bg-surface">
                <Link
                  to={`/projects/${project.slug}`}
                  aria-label={fill(copy.projects.caseStudyAria, {
                    title: project.title,
                  })}
                  className="group block"
                >
                  <img
                    src={project.cover}
                    alt={fill(copy.projects.coverAlt, { title: project.title })}
                    width={800}
                    height={600}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </Link>
              </div>
              <div className="mt-5 flex items-center justify-between gap-3">
                <span className="text-xs text-muted-foreground">
                  {project.role}
                </span>
                <StatusTag label={project.statusLabel} />
              </div>
              <h3 className="mt-2 text-xl font-semibold">{project.title}</h3>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
                {project.summary}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
              <Link
                to={`/projects/${project.slug}`}
                className="group mt-4 inline-flex min-h-11 items-center gap-1.5 text-sm font-semibold text-accent-text"
              >
                <span className="link-underline">{copy.projects.readCaseStudy}</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
