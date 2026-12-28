import { ChevronDown, CircleCheck, Send, TriangleAlert } from "lucide-react";
import { useEffect, useId, useRef, useState, type ChangeEvent, type FormEvent, type ReactNode } from "react";
import { useSearchParams } from "react-router-dom";
import { company, eventTypes } from "@/data/content";

interface FormValues {
  name: string;
  email: string;
  phone: string;
  eventType: string;
  date: string;
  guests: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;
type Status = "idle" | "invalid" | "ready";

const initialValues: FormValues = {
  name: "",
  email: "",
  phone: "",
  eventType: "",
  date: "",
  guests: "",
  message: "",
};

const errorTextClass = "mt-1.5 text-[0.78rem] leading-snug text-[#9c3a3a]";

function todayISO() {
  const now = new Date();
  return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
}

function validate(values: FormValues): FormErrors {
  const errors: FormErrors = {};

  if (values.name.trim().length < 2) errors.name = "Please enter your full name.";

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim())) {
    errors.email = "Please enter a valid email address.";
  }

  if (values.phone.replace(/\D/g, "").length < 7) {
    errors.phone = "Please enter a phone number we can reach you on.";
  }

  if (!values.eventType) errors.eventType = "Please choose the type of event.";

  if (values.date) {
    const selected = new Date(`${values.date}T00:00:00`);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (Number.isNaN(selected.getTime())) errors.date = "Please enter a valid date.";
    else if (selected < today) errors.date = "Please choose today or a future date.";
  }

  if (values.guests && !/^\d{1,6}$/.test(values.guests.trim())) {
    errors.guests = "Enter the number of guests as a figure, for example 250.";
  }

  if (values.message.trim().length < 10) {
    errors.message = "Please tell us a little about your event (at least 10 characters).";
  }

  return errors;
}

function buildMailto(values: FormValues) {
  const subject = `Event inquiry — ${values.eventType}${values.date ? ` on ${values.date}` : ""}`;
  const body = [
    `Name: ${values.name.trim()}`,
    `Email: ${values.email.trim()}`,
    `Phone: ${values.phone.trim()}`,
    `Event type: ${values.eventType}`,
    `Preferred date: ${values.date || "Not specified"}`,
    `Estimated guests: ${values.guests.trim() || "Not specified"}`,
    "",
    "Event details:",
    values.message.trim(),
  ].join("\r\n");

  return `mailto:${company.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

interface FieldProps {
  id: string;
  label: string;
  error?: string;
  required?: boolean;
  className?: string;
  children: ReactNode;
}

function Field({ id, label, error, required, className, children }: FieldProps) {
  return (
    <div className={className}>
      <label className="field-label" htmlFor={id}>
        {label}
        {required && (
          <span aria-hidden="true" className="ml-1 text-gold-deep">
            *
          </span>
        )}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className={errorTextClass}>
          {error}
        </p>
      )}
    </div>
  );
}

export function InquiryForm() {
  const [searchParams] = useSearchParams();
  const [values, setValues] = useState<FormValues>(initialValues);
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [mailtoHref, setMailtoHref] = useState("");
  const formRef = useRef<HTMLFormElement>(null);
  const uid = useId();

  useEffect(() => {
    const preset = searchParams.get("type");
    if (preset && eventTypes.includes(preset)) {
      setValues((previous) => ({ ...previous, eventType: preset }));
    }
  }, [searchParams]);

  const fieldId = (name: keyof FormValues) => `${uid}-${name}`;
  const describedBy = (name: keyof FormValues) => (errors[name] ? `${uid}-${name}-error` : undefined);

  const handleChange = (event: ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = event.target;
    const key = name as keyof FormValues;
    setValues((previous) => ({ ...previous, [key]: value }));
    setErrors((previous) => {
      if (!previous[key]) return previous;
      const next = { ...previous };
      delete next[key];
      return next;
    });
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);

    const invalidFields = Object.keys(nextErrors) as (keyof FormValues)[];
    if (invalidFields.length > 0) {
      setStatus("invalid");
      formRef.current?.querySelector<HTMLElement>(`[name="${invalidFields[0]}"]`)?.focus();
      return;
    }

    // There is no server behind this site: the validated inquiry is composed
    // into an email and handed to the visitor's own email application.
    const href = buildMailto(values);
    setMailtoHref(href);
    setStatus("ready");
    window.location.href = href;
  };

  const resetForm = () => {
    setValues(initialValues);
    setErrors({});
    setStatus("idle");
    setMailtoHref("");
  };

  if (status === "ready") {
    return (
      <div className="border border-line bg-white p-6 shadow-[0_60px_100px_-80px_rgba(37,35,33,0.6)] sm:p-9 lg:p-10">
        <CircleCheck className="h-10 w-10 text-gold-deep" aria-hidden="true" strokeWidth={1.3} />
        <h3 role="status" className="display-3 mt-5 text-ink">
          Your inquiry is ready to send
        </h3>
        <p className="body-text mt-4">
          We have opened your email app with your inquiry addressed to{" "}
          <strong className="break-all">{company.email}</strong>. Press <strong>send</strong> in your email app to
          deliver it — nothing is sent automatically from this website.
        </p>
        <p className="body-text mt-3">
          If your email app did not open, write to us directly at{" "}
          <a
            href={`mailto:${company.email}`}
            className="break-all text-burgundy underline decoration-gold/60 underline-offset-4 transition-colors hover:decoration-gold"
          >
            {company.email}
          </a>{" "}
          or call{" "}
          <a
            href={company.phones[0].href}
            className="text-burgundy underline decoration-gold/60 underline-offset-4 transition-colors hover:decoration-gold"
          >
            {company.phones[0].label}
          </a>
          .
        </p>

        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <a href={mailtoHref} className="btn btn-gold w-full sm:w-auto">
            <Send className="h-4 w-4" aria-hidden="true" />
            Open Email App Again
          </a>
          <button type="button" onClick={resetForm} className="btn btn-outline-dark w-full sm:w-auto">
            Send Another Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      ref={formRef}
      noValidate
      onSubmit={handleSubmit}
      aria-label="Event inquiry form"
      className="border border-line bg-white p-6 shadow-[0_60px_100px_-80px_rgba(37,35,33,0.6)] sm:p-9 lg:p-10"
    >
      <h3 className="display-3 text-ink">Tell us about your celebration</h3>
      <p className="body-text mt-3">
        Fields marked <span aria-hidden="true" className="text-gold-deep">*</span> are required. We will reply by
        phone or email.
      </p>

      {status === "invalid" && (
        <div
          role="alert"
          className="mt-6 flex items-start gap-3 border border-[#d9a5a0] bg-[#fdf4f2] px-4 py-3.5 text-[0.86rem] leading-relaxed text-[#8a3535]"
        >
          <TriangleAlert className="mt-0.5 h-4 w-4 flex-none" aria-hidden="true" />
          <span>Please check the highlighted fields below and try again.</span>
        </div>
      )}

      <div className="mt-7 grid gap-5 sm:grid-cols-2">
        <Field id={fieldId("name")} label="Full Name" error={errors.name} required>
          <input
            id={fieldId("name")}
            name="name"
            type="text"
            autoComplete="name"
            placeholder="Your full name"
            value={values.name}
            onChange={handleChange}
            className="field"
            aria-required="true"
            aria-invalid={Boolean(errors.name)}
            aria-describedby={describedBy("name")}
          />
        </Field>

        <Field id={fieldId("email")} label="Email Address" error={errors.email} required>
          <input
            id={fieldId("email")}
            name="email"
            type="email"
            autoComplete="email"
            inputMode="email"
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            className="field"
            aria-required="true"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={describedBy("email")}
          />
        </Field>

        <Field id={fieldId("phone")} label="Phone Number" error={errors.phone} required>
          <input
            id={fieldId("phone")}
            name="phone"
            type="tel"
            autoComplete="tel"
            inputMode="tel"
            placeholder="630-000-0000"
            value={values.phone}
            onChange={handleChange}
            className="field"
            aria-required="true"
            aria-invalid={Boolean(errors.phone)}
            aria-describedby={describedBy("phone")}
          />
        </Field>

        <Field id={fieldId("eventType")} label="Event Type" error={errors.eventType} required>
          <div className="relative">
            <select
              id={fieldId("eventType")}
              name="eventType"
              value={values.eventType}
              onChange={handleChange}
              className="field"
              aria-required="true"
              aria-invalid={Boolean(errors.eventType)}
              aria-describedby={describedBy("eventType")}
            >
              <option value="">Select an event type</option>
              {eventTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              aria-hidden="true"
            />
          </div>
        </Field>

        <Field id={fieldId("date")} label="Preferred Event Date" error={errors.date}>
          <input
            id={fieldId("date")}
            name="date"
            type="date"
            min={todayISO()}
            value={values.date}
            onChange={handleChange}
            className="field"
            aria-invalid={Boolean(errors.date)}
            aria-describedby={describedBy("date")}
          />
        </Field>

        <Field id={fieldId("guests")} label="Estimated Guest Count" error={errors.guests}>
          <input
            id={fieldId("guests")}
            name="guests"
            type="text"
            inputMode="numeric"
            placeholder="e.g. 250"
            value={values.guests}
            onChange={handleChange}
            className="field"
            aria-invalid={Boolean(errors.guests)}
            aria-describedby={describedBy("guests")}
          />
        </Field>

        <Field id={fieldId("message")} label="Event Details / Message" error={errors.message} required className="sm:col-span-2">
          <textarea
            id={fieldId("message")}
            name="message"
            rows={5}
            placeholder="Tell us about your celebration — the venue, the ceremony, the colours you love, and anything else we should know."
            value={values.message}
            onChange={handleChange}
            className="field"
            aria-required="true"
            aria-invalid={Boolean(errors.message)}
            aria-describedby={describedBy("message")}
          />
        </Field>
      </div>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className="btn btn-gold w-full sm:w-auto">
          <Send className="h-4 w-4" aria-hidden="true" />
          Send Inquiry
        </button>
        <p className="text-[0.76rem] leading-relaxed text-muted">
          Submitting opens your own email app with the inquiry addressed to {company.email}. Nothing is sent
          automatically from this website.
        </p>
      </div>
    </form>
  );
}
