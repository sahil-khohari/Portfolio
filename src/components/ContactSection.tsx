import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  ArrowUp,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  Mail,
  MapPin,
  Send,
  Terminal,
} from "lucide-react";
import { useId, useRef, useState, type FormEvent } from "react";
import { personalInfo } from "../data/portfolioData";
import { GitHubIcon, LeetCodeIcon, LinkedInIcon } from "./BrandIcons";

interface FormValues {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

const INITIAL_VALUES: FormValues = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateField(field: keyof FormValues, value: string): string | undefined {
  const trimmed = value.trim();
  if (field === "name") {
    if (trimmed.length < 2) return "Please enter your name (at least 2 characters).";
  } else if (field === "email") {
    if (!EMAIL_PATTERN.test(trimmed)) {
      return "Please enter a valid email address.";
    }
  } else if (field === "subject") {
    if (trimmed.length < 3) return "Please enter a brief subject (at least 3 characters).";
  } else if (field === "message") {
    if (trimmed.length < 10) {
      return "Please write a message of at least 10 characters.";
    }
  }
  return undefined;
}

export function ContactSection() {
  const prefersReducedMotion = Boolean(useReducedMotion());
  const [copied, setCopied] = useState(false);
  const [values, setValues] = useState<FormValues>(INITIAL_VALUES);
  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Partial<Record<keyof FormValues, boolean>>>({});
  const [submittedMailto, setSubmittedMailto] = useState<string | null>(null);

  const formHeadingId = useId();
  const nameRef = useRef<HTMLInputElement | null>(null);
  const emailRef = useRef<HTMLInputElement | null>(null);
  const subjectRef = useRef<HTMLInputElement | null>(null);
  const messageRef = useRef<HTMLTextAreaElement | null>(null);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      const textarea = document.createElement("textarea");
      textarea.value = personalInfo.email;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "absolute";
      textarea.style.left = "-9999px";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      textarea.remove();
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    }
  };

  const handleChange = (field: keyof FormValues, nextValue: string) => {
    setValues((prev) => ({ ...prev, [field]: nextValue }));
    setSubmittedMailto(null);
    // Clear existing error on input once fixed
    if (errors[field]) {
      const nextErr = validateField(field, nextValue);
      setErrors((prev) => ({ ...prev, [field]: nextErr }));
    }
  };

  const handleBlur = (field: keyof FormValues) => {
    if (!values[field].trim() && !touched[field]) return;
    setTouched((prev) => ({ ...prev, [field]: true }));
    const err = validateField(field, values[field]);
    setErrors((prev) => ({ ...prev, [field]: err }));
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const nextErrors: FormErrors = {
      name: validateField("name", values.name),
      email: validateField("email", values.email),
      subject: validateField("subject", values.subject),
      message: validateField("message", values.message),
    };

    setErrors(nextErrors);
    setTouched({ name: true, email: true, subject: true, message: true });

    const fieldOrder: Array<{
      key: keyof FormValues;
      ref: React.RefObject<HTMLInputElement | HTMLTextAreaElement | null>;
    }> = [
      { key: "name", ref: nameRef },
      { key: "email", ref: emailRef },
      { key: "subject", ref: subjectRef },
      { key: "message", ref: messageRef },
    ];

    const firstInvalid = fieldOrder.find((item) => Boolean(nextErrors[item.key]));
    if (firstInvalid) {
      firstInvalid.ref.current?.focus();
      return;
    }

    const mailtoHref = `mailto:${personalInfo.email}?subject=${encodeURIComponent(
      `[Portfolio] ${values.subject.trim()}`,
    )}&body=${encodeURIComponent(
      `Name: ${values.name.trim()}\nEmail: ${values.email.trim()}\n\n${values.message.trim()}`,
    )}`;

    setSubmittedMailto(mailtoHref);
    window.location.href = mailtoHref;
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="contact-heading"
        className="mx-auto max-w-6xl scroll-mt-28 px-6 py-20 sm:px-8"
      >
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
          className="mb-10 max-w-2xl"
        >
          <p className="font-mono text-xs tracking-widest text-cyan-400 uppercase">
            05 // CONNECT
          </p>
          <h2
            id="contact-heading"
            className="mt-2 text-3xl font-bold tracking-tight text-white sm:text-4xl"
          >
            Initialize Conversation
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
            Open to SWE, AI/ML, and Cybersecurity internships, full-time roles,
            and research collaborations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Left Column — Cyber Terminal Card */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.45 }}
            className="glass-card flex flex-col justify-between overflow-hidden rounded-2xl lg:col-span-5"
          >
            <div>
              {/* Terminal Top Bar */}
              <div className="flex items-center justify-between border-b border-white/8 bg-zinc-950/70 px-5 py-3.5">
                <div className="flex items-center gap-2">
                  <Terminal className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                  <span className="font-mono text-xs text-zinc-300">
                    sahil@khohari:~$ ./contact.sh
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[11px] text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  <span>ONLINE</span>
                </span>
              </div>

              <div className="space-y-5 p-6 sm:p-7">
                {/* Status Output */}
                <div className="rounded-xl border border-white/8 bg-zinc-950/60 p-4 font-mono text-xs leading-relaxed">
                  <p className="text-zinc-400">
                    <span className="text-cyan-400">$</span> status --availability
                  </p>
                  <p className="mt-1 text-emerald-300">
                    &gt; Available for SWE, AI/ML &amp; Cybersecurity roles
                  </p>

                  <p className="mt-3 text-zinc-400">
                    <span className="text-cyan-400">$</span> locate --base
                  </p>
                  <p className="mt-1 flex items-center gap-1.5 text-zinc-200">
                    <MapPin className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
                    <span>{personalInfo.location} · VIT Bhopal University</span>
                  </p>
                </div>

                {/* One-Click Copy Email */}
                <div>
                  <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                    Direct Email Endpoint
                  </p>
                  <div className="mt-2 flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-zinc-900/70 p-2 pl-3.5">
                    <a
                      href={`mailto:${personalInfo.email}`}
                      className="truncate font-mono text-xs text-zinc-100 hover:text-cyan-300 sm:text-sm"
                    >
                      {personalInfo.email}
                    </a>
                    <button
                      type="button"
                      onClick={() => void handleCopyEmail()}
                      aria-label={
                        copied
                          ? "Email copied to clipboard"
                          : `Copy ${personalInfo.email} to clipboard`
                      }
                      className="inline-flex min-h-9 shrink-0 items-center gap-1.5 rounded-lg border border-cyan-400/35 bg-cyan-500/15 px-3 py-1.5 font-mono text-xs font-medium text-cyan-200 transition-colors hover:bg-cyan-500/25 hover:text-white"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-400" aria-hidden="true" />
                          <span className="text-emerald-300">Copied!</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <div role="status" aria-live="polite" className="sr-only">
                    {copied ? `Copied ${personalInfo.email} to clipboard.` : ""}
                  </div>
                </div>
              </div>
            </div>

            {/* Quick Social Pills */}
            <div className="border-t border-white/8 bg-zinc-950/40 px-6 py-5 sm:px-7">
              <p className="font-mono text-[11px] tracking-wider text-zinc-400 uppercase">
                Quick Links
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                <a
                  href={personalInfo.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-interactive inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-zinc-200 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <GitHubIcon className="h-3.5 w-3.5" />
                  <span>GitHub</span>
                </a>
                <a
                  href={personalInfo.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-interactive inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-zinc-200 hover:border-cyan-400/40 hover:text-cyan-300"
                >
                  <LinkedInIcon className="h-3.5 w-3.5" />
                  <span>LinkedIn</span>
                </a>
                <a
                  href={personalInfo.leetcodeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-interactive inline-flex min-h-10 items-center gap-2 rounded-full px-4 py-2 font-mono text-xs text-zinc-200 hover:border-emerald-400/40 hover:text-emerald-300"
                >
                  <LeetCodeIcon className="h-3.5 w-3.5" />
                  <span>LeetCode</span>
                </a>
                <a
                  href={personalInfo.resumeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="glass-card-interactive inline-flex min-h-10 items-center gap-2 rounded-full border-cyan-500/30 bg-cyan-500/10 px-4 py-2 font-mono text-xs text-cyan-300 hover:border-cyan-300/50 hover:text-white"
                >
                  <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Resume</span>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column — Interactive Direct Message Form */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: prefersReducedMotion ? 0 : 0.45,
              delay: prefersReducedMotion ? 0 : 0.08,
            }}
            className="glass-card rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <h3 id={formHeadingId} className="text-lg font-semibold text-white">
              Send a Direct Message
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Validates locally and opens your default mail client pre-filled to{" "}
              <span className="font-mono text-zinc-300">{personalInfo.email}</span>.
            </p>

            <form
              noValidate
              aria-labelledby={formHeadingId}
              onSubmit={handleSubmit}
              className="mt-6 space-y-5"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Name */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="font-mono text-xs font-medium text-zinc-200"
                  >
                    Name <span className="text-cyan-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    enterKeyHint="next"
                    value={values.name}
                    onChange={(e) => handleChange("name", e.target.value)}
                    onBlur={() => handleBlur("name")}
                    aria-invalid={errors.name ? "true" : undefined}
                    aria-describedby={errors.name ? "contact-name-error" : undefined}
                    placeholder="Ada Lovelace"
                    className="min-h-12 w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-cyan-400/60"
                  />
                  {errors.name && (
                    <p
                      id="contact-name-error"
                      className="flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.name}</span>
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="font-mono text-xs font-medium text-zinc-200"
                  >
                    Email <span className="text-cyan-400" aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    autoCorrect="off"
                    autoCapitalize="none"
                    spellCheck={false}
                    enterKeyHint="next"
                    value={values.email}
                    onChange={(e) => handleChange("email", e.target.value)}
                    onBlur={() => handleBlur("email")}
                    aria-invalid={errors.email ? "true" : undefined}
                    aria-describedby={errors.email ? "contact-email-error" : undefined}
                    placeholder="you@domain.com"
                    className="min-h-12 w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-cyan-400/60"
                  />
                  {errors.email && (
                    <p
                      id="contact-email-error"
                      className="flex items-center gap-1.5 text-xs text-rose-400"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.email}</span>
                    </p>
                  )}
                </div>
              </div>

              {/* Subject */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-subject"
                  className="font-mono text-xs font-medium text-zinc-200"
                >
                  Subject <span className="text-cyan-400" aria-hidden="true">*</span>
                </label>
                <input
                  ref={subjectRef}
                  id="contact-subject"
                  name="subject"
                  type="text"
                  required
                  enterKeyHint="next"
                  value={values.subject}
                  onChange={(e) => handleChange("subject", e.target.value)}
                  onBlur={() => handleBlur("subject")}
                  aria-invalid={errors.subject ? "true" : undefined}
                  aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                  placeholder="SWE / AI-ML Opportunity or Collaboration"
                  className="min-h-12 w-full rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-2.5 text-base text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-cyan-400/60"
                />
                {errors.subject && (
                  <p
                    id="contact-subject-error"
                    className="flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.subject}</span>
                  </p>
                )}
              </div>

              {/* Message */}
              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="contact-message"
                  className="font-mono text-xs font-medium text-zinc-200"
                >
                  Message <span className="text-cyan-400" aria-hidden="true">*</span>
                </label>
                <textarea
                  ref={messageRef}
                  id="contact-message"
                  name="message"
                  required
                  rows={4}
                  value={values.message}
                  onChange={(e) => handleChange("message", e.target.value)}
                  onBlur={() => handleBlur("message")}
                  aria-invalid={errors.message ? "true" : undefined}
                  aria-describedby={errors.message ? "contact-message-error" : undefined}
                  placeholder="Tell me about the role, project, or research idea..."
                  className="min-h-28 w-full resize-y rounded-xl border border-white/10 bg-zinc-950/70 px-4 py-3 text-base text-zinc-100 placeholder:text-zinc-500 transition-colors focus:border-cyan-400/60"
                />
                {errors.message && (
                  <p
                    id="contact-message-error"
                    className="flex items-center gap-1.5 text-xs text-rose-400"
                  >
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{errors.message}</span>
                  </p>
                )}
              </div>

              {/* Submit + Status Banner */}
              <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
                <button
                  type="submit"
                  className="shimmer-surface inline-flex min-h-12 items-center gap-2 rounded-full bg-cyan-400 px-6 py-2.5 text-sm font-semibold text-zinc-950 shadow-[0_0_28px_-6px_rgba(6,182,212,0.7)] transition-colors hover:bg-cyan-300"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Transmit Message</span>
                </button>

                <span className="font-mono text-[11px] text-zinc-400">
                  Zero tracking · Direct mailto dispatch
                </span>
              </div>

              <AnimatePresence>
                {submittedMailto && (
                  <motion.div
                    role="status"
                    aria-live="polite"
                    initial={
                      prefersReducedMotion ? false : { opacity: 0, y: 6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/35 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-200"
                  >
                    <span className="flex items-center gap-2">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-emerald-400"
                        aria-hidden="true"
                      />
                      <span>
                        Draft ready! If your mail client did not open
                        automatically, click to launch:
                      </span>
                    </span>
                    <a
                      href={submittedMailto}
                      className="inline-flex items-center gap-1.5 font-mono font-semibold text-cyan-300 underline underline-offset-4 hover:text-white"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Open Mail Client</span>
                    </a>
                  </motion.div>
                )}
              </AnimatePresence>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Minimal Footer */}
      <footer className="border-t border-white/8 bg-zinc-950/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 sm:flex-row sm:px-8">
          <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
            <span className="text-zinc-200">
              SK <span className="text-zinc-600">//</span>{" "}
              <span className="text-cyan-400">{personalInfo.handle}</span>
            </span>
            <span aria-hidden="true" className="text-zinc-700">
              ·
            </span>
            <span>&copy; 2026 {personalInfo.name}</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-4 text-xs text-zinc-400">
            <a href="#about" className="hover:text-cyan-300">
              About
            </a>
            <a href="#skills" className="hover:text-cyan-300">
              Skills
            </a>
            <a href="#projects" className="hover:text-cyan-300">
              Projects
            </a>
            <a href="#certifications" className="hover:text-cyan-300">
              Certifications
            </a>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/10 bg-white/5 text-zinc-300 transition-colors hover:border-cyan-400/40 hover:text-cyan-300"
            >
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </nav>
        </div>
      </footer>
    </>
  );
}
