import { motion } from "framer-motion";
import { useLocale } from "../i18n/LocaleProvider";

export default function About() {
  const { copy, content } = useLocale();
  const about = content.about;
  return (
    <section id="about" className="relative scroll-mt-24 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              01 / {copy.sections.about}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            >
              {about.heading.lead}{" "}
              <span className="font-serif font-normal italic">{about.heading.accent}</span>
            </motion.h2>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-muted-foreground">
              {about.lead}
            </p>
          </div>

          <div>
            <div className="space-y-5">
              {about.paragraphs.map((paragraph) => (
                <motion.p
                  key={paragraph}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-80px" }}
                  transition={{ duration: 0.55 }}
                  className="text-base leading-relaxed text-muted-foreground sm:text-lg"
                >
                  {paragraph}
                </motion.p>
              ))}
            </div>

            <div className="mt-12 border-t border-border">
              {about.services.map((service, index) => (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ duration: 0.5, delay: index * 0.06 }}
                  className="grid gap-2 border-b border-border py-6 sm:grid-cols-[3rem_1fr] sm:gap-6"
                >
                  <span className="font-serif text-sm italic text-primary">
                    0{index + 1}
                  </span>
                  <div>
                    <h3 className="text-base font-semibold">{service.title}</h3>
                    <p className="mt-1.5 max-w-md text-sm leading-relaxed text-muted-foreground">
                      {service.text}
                    </p>
                  </div>
                </motion.div>
              ))}
            </div>

            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {about.facts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
                    {fact.label}
                  </dt>
                  <dd className="mt-1.5 text-sm font-medium leading-snug">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
