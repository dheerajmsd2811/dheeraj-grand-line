"use client";

import React, { useEffect, useState } from "react";
import { Send, Loader2, CheckCircle2, AlertCircle } from "lucide-react";
import { SERVICES } from "@/data/expertise";
import { PROFILE } from "@/data/profile";
import { useVoyage } from "@/context/VoyageContext";

interface ContactFormProps {
  initialService?: string;
  compact?: boolean;
}

interface FieldErrors {
  name?: string;
  email?: string;
  message?: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm({ initialService = "", compact = false }: ContactFormProps) {
  const { pushToast, playSfx } = useVoyage();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [service, setService] = useState(initialService);
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  useEffect(() => {
    if (initialService) setService(initialService);
  }, [initialService]);

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};
    if (!name.trim()) next.name = "Please enter your name.";
    else if (name.trim().length > 120) next.name = "Name must be 120 characters or fewer.";

    if (!email.trim()) next.email = "Please enter your email address.";
    else if (!EMAIL_RE.test(email.trim())) next.email = "Please enter a valid email address.";

    if (!message.trim()) next.message = "Please enter a brief message about your project.";
    else if (message.trim().length > 2000)
      next.message = "Message must be 2000 characters or fewer.";

    return next;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const fieldErrors = validate();
    setErrors(fieldErrors);

    if (Object.keys(fieldErrors).length > 0) {
      setStatusMessage({
        type: "error",
        text: "Please enter your name, email address, and message.",
      });
      return;
    }

    setIsSubmitting(true);
    setStatusMessage(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim(),
          service: service.trim(),
          message: message.trim(),
        }),
      });

      const data = await res.json().catch(() => ({}));

      if (!res.ok || !data?.ok) {
        const errText =
          data?.error ||
          `Submission could not be delivered right now. Please email ${PROFILE.email} directly.`;
        setStatusMessage({ type: "error", text: errText });
        pushToast({
          title: "Inquiry Not Delivered",
          description: errText,
          tone: "error",
        });
        return;
      }

      playSfx("select");
      setStatusMessage({
        type: "success",
        text: data.message || "Thank you! Your inquiry has been received.",
      });
      pushToast({
        title: "Message Received",
        description: "Thank you for reaching out. Dheeraj will respond shortly.",
        tone: "success",
      });
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setErrors({});
    } catch {
      const errText = `Network error while submitting. Your text is preserved—please try again or email ${PROFILE.email}.`;
      setStatusMessage({ type: "error", text: errText });
      pushToast({
        title: "Connection Error",
        description: errText,
        tone: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      aria-label="Project inquiry form"
      className="space-y-4"
    >
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="contact-name" className="mb-1.5 block text-xs font-medium text-slate-200">
            Full Name <span className="text-amber-400">*</span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            required
            maxLength={120}
            autoComplete="name"
            placeholder="Your full name"
            value={name}
            onChange={(e) => {
              setName(e.target.value);
              if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
            }}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? "contact-name-error" : undefined}
            className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
          />
          {errors.name && (
            <p id="contact-name-error" className="mt-1 text-xs text-rose-300">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="contact-email" className="mb-1.5 block text-xs font-medium text-slate-200">
            Email <span className="text-amber-400">*</span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            required
            maxLength={180}
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errors.email) setErrors((prev) => ({ ...prev, email: undefined }));
            }}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? "contact-email-error" : undefined}
            className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
          />
          {errors.email && (
            <p id="contact-email-error" className="mt-1 text-xs text-rose-300">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className={`grid grid-cols-1 gap-4 ${compact ? "" : "sm:grid-cols-2"}`}>
        {!compact && (
          <div>
            <label
              htmlFor="contact-phone"
              className="mb-1.5 block text-xs font-medium text-slate-200"
            >
              Phone Number <span className="text-slate-400">(optional)</span>
            </label>
            <input
              id="contact-phone"
              name="phone"
              type="tel"
              maxLength={30}
              autoComplete="tel"
              placeholder="+91 98765 43210"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
            />
          </div>
        )}

        <div>
          <label
            htmlFor="contact-service"
            className="mb-1.5 block text-xs font-medium text-slate-200"
          >
            Service Required
          </label>
          <select
            id="contact-service"
            name="service"
            value={service}
            onChange={(e) => setService(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-slate-950/90 px-3.5 py-2.5 text-sm text-white transition focus:border-amber-400 focus:outline-none"
          >
            <option value="">General Inquiry</option>
            {SERVICES.map((svc) => (
              <option key={svc.id} value={svc.title}>
                {svc.title}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label htmlFor="contact-message" className="mb-1.5 block text-xs font-medium text-slate-200">
          Message <span className="text-amber-400">*</span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          rows={compact ? 3 : 5}
          required
          maxLength={2000}
          placeholder="Tell me about your goals, timeline, or project..."
          value={message}
          onChange={(e) => {
            setMessage(e.target.value);
            if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
          }}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? "contact-message-error" : undefined}
          className="w-full rounded-xl border border-white/15 bg-slate-950/70 px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition focus:border-amber-400 focus:outline-none"
        />
        {errors.message && (
          <p id="contact-message-error" className="mt-1 text-xs text-rose-300">
            {errors.message}
          </p>
        )}
      </div>

      {/* Live Status Region */}
      {statusMessage && (
        <div
          role="status"
          aria-live="polite"
          className={`flex items-start gap-2.5 rounded-xl border px-3.5 py-3 text-xs leading-relaxed ${
            statusMessage.type === "success"
              ? "border-emerald-400/40 bg-emerald-950/60 text-emerald-100"
              : "border-rose-400/45 bg-rose-950/60 text-rose-100"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-300" aria-hidden="true" />
          ) : (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-rose-300" aria-hidden="true" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-amber-400 px-5 py-3 text-sm font-bold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
            <span>Sending Inquiry...</span>
          </>
        ) : (
          <>
            <Send className="h-4 w-4" aria-hidden="true" />
            <span>Submit Inquiry ↗</span>
          </>
        )}
      </button>
    </form>
  );
}
