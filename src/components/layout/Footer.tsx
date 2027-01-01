"use client";
import Link from "next/link";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { Mail } from "lucide-react";
import LinkedinGlyph from "@/components/ui/LinkedinGlyph";
import { SUBSTACK_URL, WHATSAPP_URL } from "@/lib/constants";
import WhatsAppGlyph from "@/components/ui/WhatsAppGlyph";
import { Container } from "@/components/ui/container";
import { OPEN_CONSENT_EVENT } from "@/components/analytics/ConsentBanner";

export default function Footer() {
  const gaId = process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID;
  const analyticsEnabled = Boolean(gaId && gaId !== "G-XXXXXXXXXX");
  return (
    <footer className="bg-lc-canvas text-lc-ink lc-dark pb-20 md:pb-0">
      <div className="relative">
        <div className="h-px bg-lc-stroke/25" />
      </div>
      <Container measure="full">
        <div className="flex flex-col items-center justify-between gap-8 py-14 md:flex-row md:py-16">
          <div className="flex flex-col items-center gap-4 md:items-start">
            <p className="text-center text-base text-lc-ink/80 md:text-left font-sans">
              © {new Date().getFullYear()} Alex Myers Consulting LLC. Based in
              Portugal.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 font-mono text-base">
              <Link
                href="/about"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                About
              </Link>
              <Link
                href="/services"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                Services &amp; pricing
              </Link>
              <Link
                href="/concepts"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                Concepts
              </Link>
              <Link
                href="/glossary"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                Glossary
              </Link>
              <Link
                href="/case-studies"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                Case studies
              </Link>
              <Link
                href="/how-i-work"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                How I work
              </Link>
              <Link
                href="/assessment"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                Assessment
              </Link>
              <Link
                href="/speaking"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                Speaking
              </Link>
              <Link
                href="/blog"
                className="text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms] underline-animate"
              >
                Blog
              </Link>
              <Link
                href="/privacy-policy"
                className="text-lc-ink/75 hover:text-lc-sky transition-colors duration-[140ms]"
              >
                Privacy
              </Link>
              <Link
                href="/terms-of-service"
                className="text-lc-ink/75 hover:text-lc-sky transition-colors duration-[140ms]"
              >
                Terms
              </Link>
              {analyticsEnabled && (
                <button
                  type="button"
                  onClick={() =>
                    window.dispatchEvent(new Event(OPEN_CONSENT_EVENT))
                  }
                  className="inline-flex min-h-[44px] items-center text-lc-ink/75 hover:text-lc-sky transition-colors duration-[140ms]"
                >
                  Cookie settings
                </button>
              )}
            </div>
          </div>

          <div className="flex flex-col items-center gap-3 md:items-end">
            <BookCallButton
              location="footer"
              bare
              icon="calendar"
              iconClassName="h-4 w-4"
              className="inline-flex items-center gap-2 min-h-[44px] px-2 font-mono text-base text-lc-sky hover:text-lc-light transition-colors duration-[140ms]"
            >
              Book a call
            </BookCallButton>
            <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
              <a
                href="mailto:armchairfuturist@gmail.com"
                className="inline-flex items-center gap-2 min-h-[44px] px-2 font-mono text-base text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms]"
              >
                <Mail className="h-4 w-4" />
                Email
              </a>
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="whatsapp-link inline-flex items-center gap-2 min-h-[44px] px-2 font-mono text-base text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms]"
              >
                <WhatsAppGlyph className="h-4 w-4" />
                WhatsApp
              </a>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="https://www.linkedin.com/in/alex-myers-34572a10/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-hp-lg -m-2 p-2 text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms]"
                aria-label="LinkedIn Profile"
              >
                <LinkedinGlyph className="h-5 w-5" aria-hidden="true" />
              </a>
              <a
                href={SUBSTACK_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center min-h-[44px] min-w-[44px] rounded-hp-lg -m-2 p-2 text-lc-ink/80 hover:text-lc-sky transition-colors duration-[140ms]"
                aria-label="Substack Profile"
              >
                <svg
                  role="img"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 fill-current"
                >
                  <title>Substack</title>
                  <path d="M22.539 8.242H1.46V5.406h21.08v2.836zM1.46 10.812V24L12 18.11 22.54 24V10.812H1.46zM22.54 0H1.46v2.836h21.08V0z" />
                </svg>
              </a>
            </div>
          </div>
        </div>
      </Container>
    </footer>
  );
}
