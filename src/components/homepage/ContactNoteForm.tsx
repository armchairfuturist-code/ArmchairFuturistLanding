"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Loader2, CheckCircle2, TriangleAlert } from "lucide-react";
import { useLeadCapture } from "@/lib/hooks/useLeadCapture";
import { validateEmailField } from "@/lib/lead-capture";
import { type FormEvent, useEffect, useRef } from "react";

type ConnectFields = {
  name: string;
  email: string;
  message: string;
};

function validateConnect(
  data: ConnectFields,
): Partial<Record<keyof ConnectFields, string>> | null {
  const errs: Partial<Record<keyof ConnectFields, string>> = {};
  if (!data.name.trim()) errs.name = "Please enter your name.";
  const emailError = validateEmailField(
    data.email,
    "Please enter your email.",
    "That doesn't look like a valid email address.",
  );
  if (emailError) errs.email = emailError;
  if (!data.message.trim())
    errs.message = "Please tell me a little about what you're working on.";
  return Object.keys(errs).length > 0 ? errs : null;
}

export function ContactNoteForm() {
  const formRef = useRef<HTMLFormElement>(null);
  const submitted = useRef(false);
  const {
    values: formData,
    errors: fieldErrors,
    setField,
    isLoading: loading,
    isSuccess: success,
    serverError: error,
    handleSubmit,
  } = useLeadCapture<ConnectFields>({
    endpoint: "/api/contact",
    initialValues: { name: "", email: "", message: "" },
    validate: validateConnect,
    buildBody: (v) => v,
  });

  const handleChange =
    (field: keyof ConnectFields) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setField(field, e.target.value);
    };

  useEffect(() => {
    if (!submitted.current) return;
    const firstError = formRef.current?.querySelector<HTMLElement>("[aria-invalid='true']");
    if (firstError) {
      submitted.current = false;
      firstError.focus();
    }
  }, [fieldErrors]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (loading) return;
    submitted.current = true;
    handleSubmit(event);
  }

  if (success) return <p role="status" className="text-lc-light">Message received. I’ll reply by email.</p>;

  return (
    <form ref={formRef} onSubmit={submit} className="grid gap-4 text-left" noValidate>
      <div>
        <label htmlFor="connect-name" className="block font-mono text-base text-lc-ink mb-1.5">Your name</label>
        <Input
          id="connect-name"
          name="name"
          value={formData.name}
          onChange={handleChange("name")}
          required
          autoComplete="name"
          aria-invalid={Boolean(fieldErrors.name)}
          aria-describedby={fieldErrors.name ? "connect-name-error" : undefined}
          className={`min-h-11 !text-base bg-lc-canvas border-lc-stroke/60 text-lc-light ${fieldErrors.name ? "ring-2 ring-lc-sky focus-visible:ring-lc-sky" : ""}`}
        />
        {fieldErrors.name && (
          <p id="connect-name-error" role="alert" className="mt-1.5 text-base text-lc-sky flex items-center gap-1.5">
            <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            {fieldErrors.name}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="connect-email" className="block font-mono text-base text-lc-ink mb-1.5">Your email</label>
        <Input
          id="connect-email"
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange("email")}
          required
          autoComplete="email"
          aria-invalid={Boolean(fieldErrors.email)}
          aria-describedby={fieldErrors.email ? "connect-email-error" : undefined}
          className={`min-h-11 !text-base bg-lc-canvas border-lc-stroke/60 text-lc-light ${fieldErrors.email ? "ring-2 ring-lc-sky focus-visible:ring-lc-sky" : ""}`}
        />
        {fieldErrors.email && (
          <p id="connect-email-error" role="alert" className="mt-1.5 text-base text-lc-sky flex items-center gap-1.5">
            <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            {fieldErrors.email}
          </p>
        )}
      </div>
      <div>
        <label htmlFor="connect-message" className="block font-mono text-base text-lc-ink mb-1.5">What&apos;s on your mind?</label>
        <Textarea
          id="connect-message"
          name="message"
          value={formData.message}
          onChange={handleChange("message")}
          required
          rows={3}
          maxLength={2000}
          aria-invalid={Boolean(fieldErrors.message)}
          aria-describedby={fieldErrors.message ? "connect-message-error" : undefined}
          className={`min-h-11 !text-base bg-lc-canvas border-lc-stroke/60 text-lc-light resize-none ${fieldErrors.message ? "ring-2 ring-lc-sky focus-visible:ring-lc-sky" : ""}`}
        />
        {fieldErrors.message && (
          <p id="connect-message-error" role="alert" className="mt-1.5 text-base text-lc-sky flex items-center gap-1.5">
            <TriangleAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
            {fieldErrors.message}
          </p>
        )}
      </div>
      {error && (
        <div role="alert" className="text-lc-sky text-base space-y-1">
          <p>{error}</p>
          <p className="text-lc-ink/80 text-base">Your message is still here. Try sending it again, or use a contact option above.</p>
        </div>
      )}
      <Button
        type="submit"
        disabled={loading}
        variant="navy"
        className="w-full min-h-11 disabled:cursor-wait"
      >
        {loading ? (
          <>
            <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
            Sending…
          </>
        ) : (
          "Send message"
        )}
      </Button>
    </form>
  );
}
