"use client";

import { useActionState, useEffect, useRef } from "react";
import { sendContactEmail } from "@/app/actions/contact";
import { Loader2, Send, CheckCircle, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

const subjects = [
  "Product Enquiry",
  "Order / Purchase",
  "Repair & Service",
  "Wholesale / Bulk Order",
  "Partnership",
  "Other",
];

export function ContactForm() {
  const [state, action, isPending] = useActionState(sendContactEmail, null);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state?.success) {
      formRef.current?.reset();
    }
  }, [state]);

  return (
    <form ref={formRef} action={action} className="space-y-5">
      {/* Status message */}
      {state && (
        <div
          className={cn(
            "flex items-start gap-3 p-4 rounded-xl text-sm font-medium",
            state.success
              ? "bg-green-50 text-green-700 border border-green-200"
              : "bg-red-50 text-red-700 border border-red-200"
          )}
        >
          {state.success ? (
            <CheckCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          ) : (
            <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
          )}
          {state.message}
        </div>
      )}

      {/* Name + Email */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-[var(--foreground)]">
            Full Name <span className="text-red-500">*</span>
          </label>
          <input
            name="name"
            type="text"
            placeholder="John Doe"
            required
            disabled={isPending}
            className={cn(
              "w-full px-4 py-2.5 rounded-lg text-sm",
              "bg-[var(--input)] border border-[var(--input-border)]",
              "text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]",
              "focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]",
              "disabled:opacity-60 transition-all"
            )}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-[var(--foreground)]">
            Email Address <span className="text-red-500">*</span>
          </label>
          <input
            name="email"
            type="email"
            placeholder="you@example.com"
            required
            disabled={isPending}
            className={cn(
              "w-full px-4 py-2.5 rounded-lg text-sm",
              "bg-[var(--input)] border border-[var(--input-border)]",
              "text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]",
              "focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]",
              "disabled:opacity-60 transition-all"
            )}
          />
        </div>
      </div>

      {/* Phone + Subject */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-[var(--foreground)]">
            Phone Number
          </label>
          <input
            name="phone"
            type="tel"
            placeholder="+254 712 345 678"
            disabled={isPending}
            className={cn(
              "w-full px-4 py-2.5 rounded-lg text-sm",
              "bg-[var(--input)] border border-[var(--input-border)]",
              "text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]",
              "focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]",
              "disabled:opacity-60 transition-all"
            )}
          />
        </div>
        <div className="space-y-1.5">
          <label className="text-sm font-medium text-[var(--foreground)]">
            Subject <span className="text-red-500">*</span>
          </label>
          <select
            name="subject"
            required
            disabled={isPending}
            className={cn(
              "w-full px-4 py-2.5 rounded-lg text-sm",
              "bg-[var(--input)] border border-[var(--input-border)]",
              "text-[var(--foreground)]",
              "focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]",
              "disabled:opacity-60 transition-all"
            )}
          >
            <option value="">Select a subject...</option>
            {subjects.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Message */}
      <div className="space-y-1.5">
        <label className="text-sm font-medium text-[var(--foreground)]">
          Message <span className="text-red-500">*</span>
        </label>
        <textarea
          name="message"
          rows={5}
          placeholder="Tell us how we can help you..."
          required
          disabled={isPending}
          className={cn(
            "w-full px-4 py-2.5 rounded-lg text-sm resize-none",
            "bg-[var(--input)] border border-[var(--input-border)]",
            "text-[var(--foreground)] placeholder:text-[var(--foreground-muted)]",
            "focus:outline-none focus:border-[var(--accent)] focus:ring-1 focus:ring-[var(--accent)]",
            "disabled:opacity-60 transition-all"
          )}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={isPending}
        className="w-full h-11 flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white font-semibold text-sm transition-all duration-200 disabled:opacity-60"
      >
        {isPending ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Sending...
          </>
        ) : (
          <>
            <Send className="h-4 w-4" />
            Send Message
          </>
        )}
      </button>
    </form>
  );
}