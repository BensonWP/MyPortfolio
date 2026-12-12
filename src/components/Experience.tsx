import { motion } from "framer-motion";
import { useLocale } from "../i18n/LocaleProvider";

export default function Experience() {
  const { copy, content } = useLocale();
  const experience = content.experience;

  if (experience.length === 0) {
    return null;
  }

  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.5 }}
          className="eyebrow"
        >
          03 / {copy.sections.experience}
        </motion.p>
        <motion.h2
          id="experience-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.05 }}
          className="mt-4 text-balance text-4xl font-bold tracking-tight sm:text-5xl"
        >
          <span className="text-accent-text">{copy.experience.headingLead}</span>{" "}
          <span className="font-serif font-normal italic">
            {copy.experience.headingAccent}
          </span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6, delay: 0.12 }}
          className="mt-5 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base"
        >
          {copy.experience.lead}
        </motion.p>

        <div className="relative mt-16 sm:mt-20">
          <div
            aria-hidden="true"
            className="absolute bottom-0 left-5 top-0 w-px bg-primary/45 lg:left-1/2"
          />
          <ol className="space-y-12 lg:space-y-20">
            {experience.map((job, index) => {
              const onLeft = index % 2 === 0;
              return (
                <motion.li
                  key={`${job.role}-${job.company}-${index}`}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.6, delay: 0.05 }}
                  className="relative pl-14 lg:grid lg:grid-cols-2 lg:gap-20 lg:pl-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-5 top-9 h-3.5 w-3.5 -translate-x-1/2 rounded-full bg-primary ring-4 ring-primary/20 lg:left-1/2"
                  />
                  <div className={onLeft ? "lg:col-start-1" : "lg:col-start-2"}>
                    <article
                      className={`rounded-3xl border border-primary/25 bg-surface p-6 shadow-sm transition-colors hover:border-primary/50 sm:p-8 ${
                        onLeft ? "lg:text-right" : ""
                      }`}
                    >
                      {job.tag ? (
                        <p>
                          <span className="inline-flex items-center rounded-full border border-primary/40 bg-primary/10 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-accent-text">
                            {job.tag}
                          </span>
                        </p>
                      ) : null}
                      <p
                        className={`text-sm font-semibold text-accent-text ${
                          job.tag ? "mt-3" : "mt-0"
                        }`}
                      >
                        {job.period}
                      </p>
                      <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                        {job.role}
                      </h3>
                      <p className="mt-1 text-sm text-muted-foreground sm:text-base">
                        {job.company}
                      </p>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
                        {job.summary}
                      </p>
                      {job.skills.length > 0 ? (
                        <ul
                          aria-label={job.skills.join(", ")}
                          className={`mt-6 flex flex-wrap gap-2 ${
                            onLeft ? "lg:justify-end" : ""
                          }`}
                        >
                          {job.skills.map((skill) => (
                            <li
                              key={skill}
                              className="rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-xs font-medium text-muted-foreground"
                            >
                              {skill}
                            </li>
                          ))}
                        </ul>
                      ) : null}
                    </article>
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
