import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, Linkedin } from "lucide-react";
import { Link } from "react-router-dom";
import { portraitSrc, sharedProfile, techStack } from "../content/shared";
import { useLocale } from "../i18n/LocaleProvider";
import PortraitPrint from "./PortraitPrint";

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.09, delayChildren: 0.1 } },
};

const item = {
  hidden: { opacity: 0, y: 22 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] as const },
  },
};

const socialIcon: Record<string, typeof Github> = {
  GitHub: Github,
  LinkedIn: Linkedin,
};

export default function Hero() {
  const { copy, content } = useLocale();
  const profile = content.profile;
  const reduce = useReducedMotion();

  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden pt-28 pb-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -right-40 top-0 h-[32rem] w-[32rem] rounded-full bg-primary/10 blur-3xl" />
        <div className="absolute -left-32 bottom-0 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        {!reduce &&
          Array.from({ length: 14 }).map((_, index) => (
            <motion.span
              key={index}
              className="absolute h-1 w-1 rounded-full bg-primary/60"
              style={{
                left: `${(index * 37) % 100}%`,
                top: `${(index * 53) % 100}%`,
              }}
              animate={{ y: [0, -18, 0], opacity: [0.2, 0.7, 0.2] }}
              transition={{
                duration: 8 + (index % 5) * 2,
                repeat: Infinity,
                ease: "easeInOut",
                delay: index * 0.4,
              }}
            />
          ))}
      </div>

      <motion.div
        variants={container}
        initial="hidden"
        animate="visible"
        className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-8"
      >
        <div className="grid items-center gap-14 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <div>
            <motion.p
              variants={item}
              className="inline-flex items-center gap-2.5 rounded-full border border-border bg-surface/70 px-4 py-2 text-xs font-medium text-accent-text"
            >
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
              </span>
              {profile.roles.join(" / ")}
            </motion.p>

            <motion.h1
              variants={item}
              className="mt-7 text-balance text-[clamp(2.6rem,7vw,4.8rem)] font-bold leading-[1.03] tracking-tight"
            >
              {profile.headline.lead}{" "}
              <span className="text-accent-text">{profile.headline.accent}</span>
              <br />
              <span className="font-serif font-normal italic">
                {profile.headline.close}
              </span>
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
            >
              {profile.intro}
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap gap-3">
              <Link
                to="/#contact"
                className="inline-flex min-h-12 items-center gap-2 rounded-full bg-primary px-7 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
              >
                {copy.hero.primaryCta}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/#projects"
                className="inline-flex min-h-12 items-center rounded-full border border-border px-7 text-sm font-semibold transition-colors hover:border-primary/60 hover:text-accent-text"
              >
                {copy.hero.secondaryCta}
              </Link>
            </motion.div>

            <motion.div
              variants={item}
              className="mt-9 flex items-center gap-3"
            >
              <span className="text-xs text-muted-foreground">{copy.hero.elsewhere}</span>
              <span className="h-px w-8 bg-border" aria-hidden="true" />
              {sharedProfile.socials.map((social) => {
                const Icon = socialIcon[social.label] ?? Github;
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="grid h-11 w-11 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary/60 hover:text-accent-text"
                  >
                    <Icon className="h-4.5 w-4.5" />
                  </a>
                );
              })}
            </motion.div>
          </div>

          <PortraitPrint
            src={portraitSrc}
            caption={profile.name}
            location={profile.location}
            note={profile.availability}
          />
        </div>

        <motion.div variants={item} className="mt-20">
          <p className="mb-5 text-center text-xs text-muted-foreground">
            {copy.hero.toolsLabel}
          </p>
          <div className="mask-fade relative overflow-hidden">
            <div className="flex w-max animate-marquee gap-10">
              {[...techStack, ...techStack].map((tech, index) => (
                <span
                  key={`${tech}-${index}`}
                  className="whitespace-nowrap text-lg font-semibold text-muted-foreground/60"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
