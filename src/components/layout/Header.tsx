"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookCallButton } from "@/components/ui/BookCallButton";
import { WhatsAppButton } from "@/components/ui/WhatsAppButton";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/constants";
import WhatsAppGlyph from "@/components/ui/WhatsAppGlyph";

export default function Header() {
  const navItems = [
    { href: "/#services", label: "Services & Pricing" },
    { href: "/concepts", label: "Concepts" },
    { href: "/about", label: "About" },
    { href: "/assessment", label: "Free Assessment" },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-lc-canvas/95 backdrop-blur-sm text-lc-ink lc-dark">
      <div className="border-b border-lc-stroke/20">
        <div className="container max-w-screen-2xl mx-auto px-4 h-[72px] flex items-center justify-between gap-3">
          <Link href="/" className="flex min-h-[44px] min-w-0 items-center gap-2.5">
            <Image
              src="/img-64.webp"
              alt=""
              width={32}
              height={32}
              className="shrink-0 rounded-full object-cover outline outline-1 -outline-offset-1 outline-lc-ink/20"
            />
            <span className="whitespace-nowrap font-display font-medium text-base md:text-lg tracking-tight leading-tight text-lc-light">
              The Armchair Futurist
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden min-[1180px]:flex shrink-0 items-center gap-5 xl:gap-7">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex min-h-[44px] items-center font-mono text-base text-lc-ink hover:text-lc-sky transition-colors duration-150 underline-animate"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden min-[1180px]:flex shrink-0 items-center gap-3">
            <WhatsAppButton
              location="header_desktop"
              size="default"
              variant="navy"
              className="px-4 xl:px-5"
            >
              Text me
            </WhatsAppButton>
            <BookCallButton
              location="header_desktop"
              size="default"
              variant="ghost"
              className="px-4 xl:px-5 border border-lc-stroke/40 text-lc-ink hover:border-lc-sky hover:bg-lc-slate hover:text-lc-light"
            >
              Book Free Strategy Call
            </BookCallButton>
          </div>

          <div className="flex shrink-0 items-center gap-1 min-[1180px]:hidden">
            <WhatsAppButton
              location="header_mobile_compact"
              size="sm"
              variant="navy"
              icon="none"
              className="px-3.5 h-11 min-h-[44px]"
            >
              Text
            </WhatsAppButton>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-lc-ink hover:text-lc-sky h-11 w-11 min-h-[44px] min-w-[44px]"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[280px] sm:w-[320px] bg-lc-canvas text-lc-ink border-l border-lc-stroke/30 overflow-y-auto lc-dark"
              >
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 p-4">
                  <Link href="/" className="flex items-center mb-4">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/img-64.webp"
                        alt=""
                        width={32}
                        height={32}
                        className="rounded-full object-cover outline outline-1 -outline-offset-1 outline-lc-ink/20"
                      />
                      <span className="font-display font-medium text-base text-lc-light">
                        The Armchair Futurist
                      </span>
                    </div>
                  </Link>
                  {navItems.map((item) => (
                    <Link
                      key={item.label}
                      href={item.href}
                      className="inline-flex min-h-[44px] items-center gap-2 font-mono text-base text-lc-ink hover:text-lc-sky transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 font-mono text-base text-lc-sky hover:text-lc-light transition-colors mt-2"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <BookCallButton
                    location="header_mobile"
                    size="default"
                    variant="navy"
                    className="w-full mt-2"
                  >
                    Book Free Strategy Call
                  </BookCallButton>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </header>
  );
}
