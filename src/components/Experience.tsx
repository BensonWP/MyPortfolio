import { motion } from "framer-motion";
import { useLocale } from "../i18n/LocaleProvider";

export default function Experience() {
  const { copy, content } = useLocale();
  const experience = content.experience;
  return (
    <section
      id="experience"
      className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-1/3 h-72 w-72 rounded-full bg-primary/5 blur-3xl"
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
        <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="text-3xl font-bold tracking-tight sm:text-4xl"
          >
            {copy.experience.heading}
          </motion.h2>
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {copy.experience.lead}
          </p>
        </div>

        <ol className="mt-14 border-t border-border">
          {experience.map((job, index) => (
            <motion.li
              key={`${job.role}-${job.company}-${index}`}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.55, delay: index * 0.08 }}
              className="grid gap-3 border-b border-border py-8 sm:grid-cols-[12rem_1fr] sm:gap-10"
            >
              <div>
                <p className="font-mono text-xs tracking-wide text-muted-foreground">
                  {job.period}
                </p>
                <div className="mt-2 h-px w-10 bg-primary" aria-hidden="true" />
              </div>
              <div>
                <h3 className="text-lg font-semibold">
                  {job.role}
                  <span className="font-normal text-muted-foreground">
                    {" "}
                    / {job.company}
                  </span>
                </h3>
                <ul className="mt-3 space-y-2">
                  {job.points.map((point) => (
                    <li
                      key={point}
                      className="flex gap-3 text-sm leading-relaxed text-muted-foreground"
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1 w-1 shrink-0 rounded-full bg-primary"
                      />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
