"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { AnimatePresence, motion, type Variants } from "motion/react";
import { ArrowRight, CheckCircle2, ChevronDown, Loader2, Mail, Phone, RefreshCw } from "lucide-react";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_HREF } from "@/lib/contact";
import { trackEvent } from "@/lib/analytics";
import { LIMITS, buildEnquiryMailto, validateEnquiry, type EnquiryErrors, type EnquiryFields } from "@/lib/enquiry";
import Reveal from "@/components/Reveal";
import { ImageReveal } from "@/components/motion/Motion";
import { EASE, VIEWPORT } from "@/components/motion/variants";
import Photo from "@/components/v2/Photo";

/* Optional role: prepended to the message text so the existing backend receives it unchanged. */
const ROLES = ["School owner / management", "Principal", "School administrator", "Transport manager", "Teacher", "Parent", "Other"];
const ROLE_PREFIX_ROOM = 40;

/** The visible fields. Enquiry type is not shown: "Request a Demo" links add ?type=demo. */
type FormData = Omit<EnquiryFields, "enquiryType">;
type FormErrors = EnquiryErrors;

const EMPTY: FormData = {
  fullName: "",
  email: "",
  organization: "",
  phone: "",
  message: "",
};

/** Pricing links (/#pricing) add ?topic= so the message starts with the right request. */
const TOPIC_MESSAGES: Record<string, string> = {
  transport: "I'd like pricing for Maaptrix School Transportation for our school.",
  management: "I'd like pricing for Maaptrix School Management for our school.",
  both: "I'd like to discuss both Maaptrix School Transportation and School Management for our school.",
};

const enquiryTypeFromUrl = () =>
  new URLSearchParams(window.location.search).get("type") === "demo" ? "Demo request" : "General enquiry";

/*
 * Contact motion is deliberately quiet: fields fade up a few pixels one after another,
 * the label of the active field takes the action colour (.mx-field in globals.css), and
 * the form and its confirmation cross-fade instead of jumping.
 */
const FIELDS: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06, delayChildren: 0.15 } },
};
const FIELD: Variants = {
  hidden: { opacity: 0, y: 10 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: EASE } },
};

/** Keeps one AnimatePresence across the form's states so switching between them cross-fades. */
function Swap({ view, children }: { view: string; children: ReactNode }) {
  return (
    <AnimatePresence mode="wait" initial={false}>
      <motion.div
        key={view}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -6 }}
        transition={{ duration: 0.3, ease: EASE }}
      >
        {children}
      </motion.div>
    </AnimatePresence>
  );
}

// Styling comes from the design-system .ds-input class; aria-invalid drives the red error state.
const inputBase = "ds-input";
const inputOk = "";
const inputErr = "bg-[#FFFBFA]";

function Field({
  id,
  label,
  required,
  error,
  children,
}: {
  id: string;
  label: string;
  required?: boolean;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <motion.div className="mx-field" variants={FIELD}>
      <label htmlFor={id} className="mb-2 block text-[14px] font-semibold text-[#10233F]">
        {label}{" "}
        {required ? (
          <span className="text-[#0757C9]" aria-hidden>
            *
          </span>
        ) : (
          <span className="font-normal text-[#5B6B80]">(optional)</span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-2 text-[13px] font-medium text-[#B42318]">
          {error}
        </p>
      )}
    </motion.div>
  );
}

function ContactForm({
  formRef,
}: {
  formRef: React.RefObject<HTMLFormElement | null>;
}) {
  const [data, setData] = useState<FormData>(EMPTY);
  const [role, setRole] = useState("");
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const [sent, setSent] = useState(false);
  const [failure, setFailure] = useState<string | null>(null);
  // Pre-filled email for the visitor's own email app, used when the server can't send.
  const [mailto, setMailto] = useState<string | null>(null);
  const [mailtoOpened, setMailtoOpened] = useState(false);
  const honeypot = useRef<HTMLInputElement>(null);

  // Pre-fill the message from a pricing link once, after hydration (static export has no query at build time).
  useEffect(() => {
    const msg = TOPIC_MESSAGES[new URLSearchParams(window.location.search).get("topic") ?? ""];
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time read of the URL after mount
    if (msg) setData((d) => (d.message ? d : { ...d, message: msg }));
  }, []);
  // When the visitor first touched the form: drives form_start and the server's too-fast bot check.
  const startedAt = useRef<number | null>(null);

  const onFirstInput = () => {
    if (startedAt.current !== null) return;
    startedAt.current = Date.now();
    trackEvent("form_start", { form_name: "contact" });
  };

  const set = <K extends keyof FormData>(key: K, value: FormData[K]) => {
    setData((d) => ({ ...d, [key]: value }));
    if (errors[key]) setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const a11y = (key: keyof FormData) => ({
    "aria-invalid": Boolean(errors[key]),
    "aria-describedby": errors[key] ? `${key}-error` : undefined,
  });

  const onSubmit = async (ev: React.FormEvent<HTMLFormElement>) => {
    ev.preventDefault();
    if (submitting) return;
    const enquiry: EnquiryFields = { ...data, enquiryType: enquiryTypeFromUrl() };
    const found = validateEnquiry(enquiry);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      document.getElementById(first)?.focus();
      return;
    }
    // Validation ran on the visitor's own fields; the optional role is added to the message only for sending.
    const outgoing: EnquiryFields = role ? { ...enquiry, message: `Role: ${role}\n\n${enquiry.message}` } : enquiry;
    setSubmitting(true);
    setFailure(null);
    setMailto(null);
    trackEvent("form_submit", { form_name: "contact", enquiry_type: enquiry.enquiryType });
    try {
      const res = await fetch("/api/contact.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...outgoing,
          pagePath: window.location.pathname,
          startedAt: startedAt.current,
          website: honeypot.current?.value ?? "",
        }),
      });
      const body = (await res.json().catch(() => ({}))) as { error?: string; errors?: FormErrors; fallback?: string };
      if (body.fallback === "mailto") {
        const href = buildEnquiryMailto(outgoing, CONTACT_EMAIL);
        setMailto(href);
        if (res.status === 503) {
          // Online sending isn't configured: behave like the original form and hand off to the email app.
          trackEvent("contact_mailto_fallback", { form_name: "contact", enquiry_type: enquiry.enquiryType });
          window.location.href = href;
          setMailtoOpened(true);
          return;
        }
      }
      if (!res.ok) {
        if (body.errors) setErrors(body.errors);
        setFailure(body.error ?? "We couldn't send your message right now.");
        return;
      }
      trackEvent("generate_lead", { form_name: "contact", enquiry_type: enquiry.enquiryType });
      setSent(true);
    } catch {
      setFailure("We couldn't reach our server. Please check your connection and try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (mailtoOpened && mailto) {
    return (
      <Swap view="mailto">
      <div className="ds-card rounded-[28px] p-8 text-center sm:p-12" role="status">
        <span className="ds-icon mx-auto h-14 w-14 rounded-2xl">
          <CheckCircle2 className="h-7 w-7" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-[26px] font-semibold tracking-[-0.02em] text-[#10233F]">Your message is ready to send</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#475569]">
          We&apos;ve opened your email app with your enquiry addressed to {CONTACT_EMAIL}. Press send there and the
          Maaptrix team will reply by email.
        </p>
        <p className="mx-auto mt-3 max-w-md text-[14px] text-[#475569]">
          Email app didn&apos;t open?{" "}
          <a href={mailto} className="font-semibold text-[#0757C9] underline underline-offset-2 hover:text-[#10233F]">
            Try again
          </a>{" "}
          or call{" "}
          <a href={CONTACT_PHONE_HREF} className="font-semibold text-[#0757C9] underline underline-offset-2 hover:text-[#10233F]">
            {CONTACT_PHONE}
          </a>
          .
        </p>
        <button
          type="button"
          onClick={() => {
            setData(EMPTY);
            setMailto(null);
            setMailtoOpened(false);
            startedAt.current = null;
          }}
          className="ds-btn ds-btn-secondary mt-8"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Start a new enquiry
        </button>
      </div>
      </Swap>
    );
  }

  if (sent) {
    return (
      <Swap view="sent">
      <div className="ds-card rounded-[28px] p-8 text-center sm:p-12" role="status">
        <span className="ds-icon mx-auto h-14 w-14 rounded-2xl">
          <CheckCircle2 className="h-7 w-7" aria-hidden />
        </span>
        <h3 className="mt-6 font-display text-[26px] font-semibold tracking-[-0.02em] text-[#10233F]">Thank you, your message has been sent</h3>
        <p className="mx-auto mt-3 max-w-md text-[15px] leading-relaxed text-[#475569]">
          The Maaptrix team has received your enquiry and will reply to {data.email.trim()} by email.
        </p>
        <button
          type="button"
          onClick={() => {
            setData(EMPTY);
            setRole("");
            setSent(false);
            startedAt.current = null;
          }}
          className="ds-btn ds-btn-secondary mt-8"
        >
          <RefreshCw className="h-4 w-4" aria-hidden />
          Start a new enquiry
        </button>
      </div>
      </Swap>
    );
  }

  return (
    <Swap view="form">
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onInput={onFirstInput}
      noValidate
      aria-labelledby="form-heading"
      className="ds-card rounded-[28px] p-6 shadow-[var(--ds-shadow-lg)] sm:p-9 lg:p-11"
    >
      <h2 id="form-heading" className="font-display text-[28px] font-semibold tracking-[-0.025em] text-[#10233F] sm:text-[34px]">
        Send us a message
      </h2>
      <p className="mt-1 text-[14px] text-[#475569]">
        Fields marked <span className="text-[#0757C9]">*</span> are required.
      </p>

      {/* Honeypot: hidden from people, often filled in by spam bots. */}
      <div className="absolute -left-[10000px] h-px w-px overflow-hidden" aria-hidden>
        <label htmlFor="website">Website</label>
        <input ref={honeypot} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <motion.div className="mt-6 grid gap-5 sm:grid-cols-2" variants={FIELDS} initial="hidden" whileInView="show" viewport={VIEWPORT}>
        <Field id="fullName" label="Full name" required error={errors.fullName}>
          <input
            id="fullName"
            name="fullName"
            autoComplete="name"
            maxLength={LIMITS.fullName}
            value={data.fullName}
            onChange={(e) => set("fullName", e.target.value)}
            placeholder="Your name"
            className={`${inputBase} ${errors.fullName ? inputErr : inputOk}`}
            {...a11y("fullName")}
          />
        </Field>
        <Field id="email" label="Work email" required error={errors.email}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            maxLength={LIMITS.email}
            value={data.email}
            onChange={(e) => set("email", e.target.value)}
            placeholder="you@organization.com"
            className={`${inputBase} ${errors.email ? inputErr : inputOk}`}
            {...a11y("email")}
          />
        </Field>
        <Field id="organization" label="School / organization name" required error={errors.organization}>
          <input
            id="organization"
            name="organization"
            autoComplete="organization"
            maxLength={LIMITS.organization}
            value={data.organization}
            onChange={(e) => set("organization", e.target.value)}
            placeholder="School or company name"
            className={`${inputBase} ${errors.organization ? inputErr : inputOk}`}
            {...a11y("organization")}
          />
        </Field>
        <Field id="phone" label="Phone" error={errors.phone}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={LIMITS.phone}
            value={data.phone}
            onChange={(e) => set("phone", e.target.value)}
            placeholder="+91 98765 43210"
            className={`${inputBase} ${errors.phone ? inputErr : inputOk}`}
            {...a11y("phone")}
          />
        </Field>
        <div className="sm:col-span-2">
          <Field id="role" label="Your role">
            <div className="relative">
              <select
                id="role"
                name="role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className={`${inputBase} appearance-none pr-11`}
              >
                <option value="">Select your role</option>
                {ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-4 top-1/2 h-4 w-4 -translate-y-1/2 text-[#5B6B80]" aria-hidden />
            </div>
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field id="message" label="Message" required error={errors.message}>
            <textarea
              id="message"
              name="message"
              rows={4}
              maxLength={LIMITS.message - ROLE_PREFIX_ROOM}
              value={data.message}
              onChange={(e) => set("message", e.target.value)}
              placeholder="Tell us what you're looking for, or which product you'd like to discuss."
              className={`${inputBase} ${errors.message ? inputErr : inputOk} resize-y`}
              {...a11y("message")}
            />
          </Field>
        </div>
      </motion.div>

      {failure && (
        <div role="alert" className="mt-6 rounded-2xl border border-[#F3C4BF] bg-[#FFFBFA] px-5 py-4 text-[14px] text-[#10233F]">
          <p className="font-semibold">{failure}</p>
          {mailto && (
            <p className="mt-1 text-[#475569]">
              <a href={mailto} className="font-semibold text-[#0757C9] underline underline-offset-2 hover:text-[#10233F]">
                Send it from your email app instead
              </a>{" "}
              (your message is already filled in).
            </p>
          )}
          <p className="mt-1 text-[#475569]">
            Please try again, or reach us directly at{" "}
            <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-[#0757C9] underline underline-offset-2 hover:text-[#10233F]">
              {CONTACT_EMAIL}
            </a>{" "}
            or{" "}
            <a href={CONTACT_PHONE_HREF} className="font-semibold text-[#0757C9] underline underline-offset-2 hover:text-[#10233F]">
              {CONTACT_PHONE}
            </a>
            .
          </p>
        </div>
      )}

      <button
        type="submit"
        disabled={submitting}
        aria-busy={submitting}
        className="ds-btn ds-btn-primary ds-btn-lg mx-btn-sheen mt-8 w-full"
      >
        {submitting ? (
          <>
            <Loader2 className="animate-spin" aria-hidden />
            Sending…
          </>
        ) : (
          <>
            Send Message
            <ArrowRight aria-hidden />
          </>
        )}
      </button>
    </form>
    </Swap>
  );
}

const DETAILS = [
  { icon: Mail, label: "Email", value: CONTACT_EMAIL, href: `mailto:${CONTACT_EMAIL}` },
  { icon: Phone, label: "Phone", value: CONTACT_PHONE, href: CONTACT_PHONE_HREF },
];

export default function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);

  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24" aria-label="Contact details and enquiry form">
      <div className="page-container">
        <div className="grid items-start gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <Reveal y={10} duration={0.5}>
              <h2 className="ds-h2">Let&apos;s Connect</h2>
              <p className="ds-lead mt-4">Reach us directly, or use the form and we&apos;ll reply by email.</p>
            </Reveal>

            <dl className="mt-8 space-y-3">
              {DETAILS.map(({ icon: Icon, label, value, href }, i) => (
                <Reveal key={label} y={10} duration={0.5} delay={0.12 + i * 0.1}>
                  <dt className="sr-only">{label}</dt>
                  <dd>
                    <a href={href} className="ds-card ds-card-hover flex items-center gap-5 rounded-[20px] px-5 py-4">
                      <span className="ds-icon">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden />
                      </span>
                      <span>
                        <span className="block text-[12px] font-semibold uppercase tracking-[0.14em] text-[#5B6B80]">{label}</span>
                        <span className="block text-[16.5px] font-semibold text-[#10233F]">{value}</span>
                      </span>
                    </a>
                  </dd>
                </Reveal>
              ))}
            </dl>

            <ImageReveal className="mt-8 hidden rounded-[24px] lg:block">
              <Photo
                name="parent-child"
                alt="A mother smiling as she holds her young daughter"
                aspect="aspect-[4/3]"
                position="object-[50%_30%]"
                sizes="(min-width: 1024px) 480px, 100vw"
                className="rounded-[24px]"
              />
            </ImageReveal>
          </div>

          <Reveal y={12} duration={0.5} delay={0.08} className="lg:col-span-7">
            <ContactForm formRef={formRef} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
