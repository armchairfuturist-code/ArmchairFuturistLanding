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
import { Menu, FileText, MessageCircle } from 'lucide-react';
import Image from "next/image";
import { WHATSAPP_URL } from "@/lib/constants";
import WhatsAppGlyph from "@/components/ui/WhatsAppGlyph";

export default function Header() {
  const navItems = [
    { href: "/#ai-guidance", label: "Coaching" },
    { href: "/#services", label: "Services" },
    // The concept cluster was reachable only from a single footer link. The
    // site's thinking is a differentiator, not a footer afterthought.
    { href: "/concepts", label: "Concepts" },
    { href: "/about", label: "About", icon: FileText },
  ];

  return (
    <header className="sticky top-0 z-50 w-full bg-ink text-white">
      {/* Merged PlayStation + USVC navigation */}
      {/* Black backdrop at every scroll position, PlayStation convention */}
      <div className="bg-ink border-b border-[#b2d5ff]/10">
        <div className="container max-w-screen-2xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo, left-aligned (USVC-style) */}
          <Link href="/" className="flex min-h-[44px] items-center space-x-3">
            <Image
              src="/img-64.webp"
              alt=""
              width={32}
              height={32}
              className="rounded-full object-cover outline outline-1 -outline-offset-1 outline-white/10"
            />
            <span className="font-medium text-sm text-white font-display">
              The Armchair Futurist
            </span>
          </Link>

          {/* Nav links, center (USVC-style layout). /services carries a
              second nav for the breadcrumb, so this one needs a name or a
              screen reader announces two anonymous "navigation" landmarks. */}
          <nav aria-label="Primary" className="hidden lg:flex items-center gap-8">
            {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center text-sm font-[400] text-white/80 hover:text-hp-bright transition-colors duration-150 underline-animate"
                >
                  {item.label}
                </Link>
            ))}
          </nav>

          {/* CTAs, right-aligned (USVC-style).
              WhatsApp is the labelled primary; booking is a visible secondary.
              It cannot use variant="outline" here: that variant is
              `bg-transparent text-ink`, which is near-black text on this
              near-black header, so the button read as an empty box until hover
              flipped it to blue. The header is always dark, so the secondary
              treatment is spelled out for a dark surface. */}
          <div className="hidden lg:flex items-center gap-4">
            <Link
              href="/assessment"
              className="inline-flex min-h-[44px] items-center text-sm text-white/70 hover:text-hp-bright transition-colors duration-150"
            >
              Take the Free Assessment
            </Link>
            <WhatsAppButton location="header_desktop" size="default" variant="default">
              Text me
            </WhatsAppButton>
            <BookCallButton
              location="header_desktop"
              size="default"
              className="border border-white/30 bg-transparent text-white hover:border-white/60 hover:bg-white/10 hover:text-white"
            >
              Book Free Strategy Call
            </BookCallButton>
          </div>

          {/* Mobile, compact CTAs always visible, plus hamburger for nav */}
          <div className="lg:hidden flex items-center gap-1">
            <WhatsAppButton
              location="header_mobile_compact"
              size="sm"
              variant="default"
              icon="none"
              className="text-xs px-3 h-11 min-h-[44px]"
            >
              Text
            </WhatsAppButton>
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:text-hp-bright h-11 w-11 min-h-[44px] min-w-[44px]"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[260px] sm:w-[300px] bg-ink text-white border-l border-[#b2d5ff]/20 overflow-y-auto"
              >
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col space-y-4 p-4">
                  <Link href="/" className="flex items-center space-y-3 mb-6">
                    <div className="flex items-center space-x-3">
                      <Image
                        src="/img-64.webp"
                        alt=""
                        width={32}
                        height={32}
                        className="rounded-full object-cover outline outline-1 -outline-offset-1 outline-white/10"
                      />
                      <span className="font-medium text-sm text-white font-display">
                        The Armchair Futurist
                      </span>
                    </div>
                  </Link>
                  {navItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-[400] text-white/80 hover:text-hp-bright transition-colors"
                      >
                        {item.label}
                      </Link>
                  ))}
                  <Link
                    href="/assessment"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-hp-bright hover:text-white transition-colors mt-2"
                  >
                    Take the Free Assessment
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm text-white/70 hover:text-hp-bright transition-colors"
                  >
                    <WhatsAppGlyph className="h-4 w-4" />
                    WhatsApp
                  </a>
                  <BookCallButton
                    location="header_mobile"
                    size="default"
                    variant="default"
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


