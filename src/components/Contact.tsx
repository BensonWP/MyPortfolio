import { useState, type ChangeEvent, type FormEvent } from "react";
import { motion } from "framer-motion";
import { AlertCircle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { sharedProfile } from "../content/shared";
import { fill } from "../i18n/copy";
import { useLocale } from "../i18n/LocaleProvider";

type Errors = Partial<Record<"name" | "email" | "message", string>>;

const inputClass =
  "w-full rounded-xl border border-border-strong bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/70 focus:border-primary focus:outline-none";

export default function Contact() {
  const { copy } = useLocale();
  const [values, setValues] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);

  const update = (field: keyof typeof values) => (
    event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    setValues((current) => ({ ...current, [field]: event.target.value }));
    setErrors((current) => ({ ...current, [field]: undefined }));
    setSent(false);
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const next: Errors = {};
    if (!values.name.trim()) next.name = copy.contact.nameRequired;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      next.email = copy.contact.emailInvalid;
    }
    if (values.message.trim().length < 10) {
      next.message = copy.contact.messageTooShort;
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const subject = encodeURIComponent(
      fill(copy.contact.subject, { name: values.name }),
    );
    const body = encodeURIComponent(
      `${values.message}\n\nReply to: ${values.email}`,
    );
    window.location.href = `mailto:${sharedProfile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  return (
    <section id="contact" className="relative scroll-mt-24 overflow-hidden py-24 sm:py-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-10 h-96 w-96 rounded-full bg-primary/5 blur-3xl"
      />
      <div className="relative mx-auto w-full max-w-6xl px-5 sm:px-8">
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <div>
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.5 }}
              className="eyebrow"
            >
              04 / {copy.sections.contact}
            </motion.p>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.6, delay: 0.05 }}
              className="mt-4 text-balance text-3xl font-bold leading-tight tracking-tight sm:text-4xl"
            >
              {copy.contact.headingLead}{" "}
              <span className="font-serif font-normal italic">{copy.contact.headingAccent}</span>
            </motion.h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground sm:text-base">
              {copy.contact.lead}
            </p>

            <div className="mt-8">
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                {copy.contact.emailLabel}
              </p>
              <a
                href={`mailto:${sharedProfile.email}`}
                className="link-underline mt-1 inline-flex min-h-11 items-center gap-1.5 text-base font-medium text-accent-text"
              >
                {sharedProfile.email}
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-8 flex flex-wrap gap-4">
              {sharedProfile.socials.map((social) => (
                <a
                  key={social.label}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {social.label}
                </a>
              ))}
            </div>
          </div>

          <motion.form
            noValidate
            onSubmit={handleSubmit}
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-60px" }}
            transition={{ duration: 0.6 }}
            className="rounded-3xl border border-border bg-surface p-6 sm:p-8"
          >
            <div className="space-y-5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-2 block text-sm font-medium"
                >
                  {copy.contact.nameLabel}
                </label>
                <input
                  id="name"
                  name="name"
                  value={values.name}
                  onChange={update("name")}
                  autoComplete="name"
                  placeholder={copy.contact.namePlaceholder}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={inputClass}
                />
                {errors.name && (
                  <p id="name-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-highlight">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="mb-2 block text-sm font-medium"
                >
                  {copy.contact.emailLabel}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={update("email")}
                  autoComplete="email"
                  placeholder={copy.contact.emailPlaceholder}
                  aria-invalid={Boolean(errors.email)}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className={inputClass}
                />
                {errors.email && (
                  <p id="email-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-highlight">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.email}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="mb-2 block text-sm font-medium"
                >
                  {copy.contact.messageLabel}
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  value={values.message}
                  onChange={update("message")}
                  placeholder={copy.contact.messagePlaceholder}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? "message-error" : undefined}
                  className={`${inputClass} resize-none`}
                />
                {errors.message && (
                  <p id="message-error" role="alert" className="mt-2 flex items-center gap-1.5 text-xs font-medium text-highlight">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    {errors.message}
                  </p>
                )}
              </div>
            </div>

            <button
              type="submit"
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-sm font-semibold text-white transition-colors hover:bg-primary-strong"
            >
              {copy.contact.submit}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <p aria-live="polite" className="mt-4 min-h-5 text-center text-xs">
              {sent ? (
                <span className="inline-flex items-center gap-1.5 text-accent-text">
                  <CheckCircle2 className="h-4 w-4" aria-hidden="true" />
                  {copy.contact.sent}
                </span>
              ) : (
                <span className="text-muted-foreground">
                  {copy.contact.privacyNote}
                </span>
              )}
            </p>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
