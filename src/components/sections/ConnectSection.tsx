"use client";

import { Button } from "@/components/ui/button";
import { motion, AnimatePresence } from "motion/react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { BlurFade } from "@/components/ui/blur-fade";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import { Loader2, CheckCircle2, TriangleAlert } from "lucide-react";
import { useLeadCapture } from "@/lib/hooks/useLeadCapture";
import { validateEmailField } from "@/lib/lead-capture";
import { useFineHover } from "@/lib/pointer";
import { trackEvent } from "@/lib/analytics";
import { EASE_OUT } from "@/lib/easing";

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

export default function ConnectSection() {
  const fineHover = useFineHover();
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

  return (
    <section className="py-20 md:py-28 bg-lc-canvas text-lc-ink scroll-mt-20 lc-dark">
      <motion.div
        className="container mx-auto px-4 md:px-6 text-center"
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.28, ease: EASE_OUT }}
      >
        <BlurFade inView>
          <h2 className="font-display text-display font-light text-lc-sky mb-6 max-w-3xl mx-auto">
            One honest conversation. You leave with a next step either way.
          </h2>
        </BlurFade>
        <BlurFade inView delay={0.08}>
          <p className="max-w-2xl mx-auto text-lg text-lc-ink/90 mb-10 font-sans">
            You don&apos;t need it all figured out. You need one honest
            conversation about your next step, with someone who&apos;s been
            here before.
          </p>
        </BlurFade>
        <BlurFade inView delay={0.12}>
          <motion.div
            whileHover={fineHover ? { y: -2 } : undefined}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className="inline-flex flex-col sm:flex-row w-full sm:w-auto items-stretch sm:items-center justify-center gap-3"
          >
            <WhatsAppButton
              location="connect_whatsapp"
              size="lg"
              variant="navy"
              iconClassName="mr-2 h-5 w-5"
              className="whitespace-normal sm:whitespace-nowrap"
            >
              Text me on WhatsApp
            </WhatsAppButton>
          </motion.div>
          <p className="mt-5 text-base text-lc-ink/80 max-w-xl mx-auto">
            I answer these myself, usually within hours. No pitch. Most
            clients are self-sufficient in eight to ten weeks, so this call is
            step one or a pointer elsewhere.
          </p>
          <p className="mt-4 text-base text-lc-ink/80">
            If you are not sure yet,{" "}
            <BookCallButton
              location="connect_book_call"
              bare
              icon="none"
              onClick={() => trackEvent("connect_book_call_link")}
              className="inline-flex items-center min-h-[44px] py-2 font-mono text-lc-sky underline underline-offset-4 hover:text-lc-light transition-colors"
            >
              book a free strategy call
            </BookCallButton>{" "}
            and we&apos;ll work out what that step is before you commit to
            anything.
          </p>
        </BlurFade>

        <details className="mt-10 w-full max-w-lg mx-auto group">
          <summary className="cursor-pointer list-none inline-flex items-center gap-2 px-2 font-mono text-base text-lc-sky underline underline-offset-4 hover:text-lc-light transition-colors justify-center min-h-[44px] [&::-webkit-details-marker]:hidden">
            Prefer writing? Send a note instead
            <span className="text-base font-mono text-lc-ink/80 group-open:hidden">Expand</span>
            <span className="text-base font-mono text-lc-ink/80 hidden group-open:inline">Collapse</span>
          </summary>
          <motion.div
            className="mt-6 w-full lc-dark-frame p-6 md:p-8"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.24, delay: 0.08 }}
          >
            <div role="status" aria-live="polite">
              <AnimatePresence mode="wait" initial={false}>
                {success ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                    className="p-4 text-center"
                  >
                    <CheckCircle2 className="mx-auto h-8 w-8 text-lc-sky mb-3" aria-hidden="true" />
                    <p className="text-lc-light font-medium text-lg">
                      Message received.
                    </p>
                    <p className="mt-1.5 text-base text-lc-ink/85">A reply from me, with no pitch attached to it.</p>
                    <p className="mt-4 font-mono text-base text-lc-sky">Received. I reply to every note.</p>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    onSubmit={handleSubmit}
                    className="grid gap-4 text-left"
                    noValidate
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.24, ease: EASE_OUT }}
                  >
                    <div>
                      <label htmlFor="connect-name" className="block font-mono text-base text-lc-ink mb-1.5">Your name</label>
                      <Input
                        id="connect-name"
                        name="name"
                        placeholder="Jane Silva"
                        value={formData.name}
                        onChange={handleChange("name")}
                        required
                        autoComplete="name"
                        aria-invalid={Boolean(fieldErrors.name)}
                        aria-describedby={fieldErrors.name ? "connect-name-error" : undefined}
                        className={`bg-lc-canvas border-lc-stroke/45 text-lc-light placeholder:text-lc-ink/55 ${fieldErrors.name ? "ring-2 ring-lc-sky focus-visible:ring-lc-sky" : ""}`}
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
                        placeholder="jane@studio.co"
                        value={formData.email}
                        onChange={handleChange("email")}
                        required
                        autoComplete="email"
                        aria-invalid={Boolean(fieldErrors.email)}
                        aria-describedby={fieldErrors.email ? "connect-email-error" : undefined}
                        className={`bg-lc-canvas border-lc-stroke/45 text-lc-light placeholder:text-lc-ink/55 ${fieldErrors.email ? "ring-2 ring-lc-sky focus-visible:ring-lc-sky" : ""}`}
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
                        placeholder="I run a small consultancy and…"
                        value={formData.message}
                        onChange={handleChange("message")}
                        required
                        rows={3}
                        maxLength={2000}
                        aria-invalid={Boolean(fieldErrors.message)}
                        aria-describedby={fieldErrors.message ? "connect-message-error" : undefined}
                        className={`bg-lc-canvas border-lc-stroke/45 text-lc-light placeholder:text-lc-ink/55 resize-none ${fieldErrors.message ? "ring-2 ring-lc-sky focus-visible:ring-lc-sky" : ""}`}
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
                        <p className="text-lc-ink/80 text-base">Your message is still here. Press Send again, or book a call above.</p>
                      </div>
                    )}
                    <Button
                      type="submit"
                      disabled={loading}
                      variant="navy"
                      className="w-full disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {loading ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending...
                        </>
                      ) : (
                        "Send message"
                      )}
                    </Button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </details>
      </motion.div>
    </section>
  );
}
