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
    <header className="sticky top-0 z-50 w-full bg-card text-foreground">
      <div className="bg-card border-b border-border">
        <div className="container max-w-screen-2xl mx-auto px-4 h-16 flex items-center justify-between gap-2">
          {/* Logo, left-aligned (USVC-style) */}
          <Link href="/" className="flex min-h-[44px] min-w-0 items-center gap-2">
            <Image
              src="/img-64.webp"
              alt=""
              width={32}
              height={32}
              className="shrink-0 rounded-full object-cover outline outline-1 -outline-offset-1 outline-ink/10"
            />
            <span className="font-medium text-sm leading-tight text-foreground font-display">
              The Armchair Futurist
            </span>
          </Link>

          {/* Nav links, center (USVC-style layout). /services carries a
              second nav for the breadcrumb, so this one needs a name or a
              screen reader announces two anonymous "navigation" landmarks. */}
          <nav aria-label="Primary" className="hidden min-[1100px]:flex shrink-0 items-center gap-3 xl:gap-7">
            {navItems.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="inline-flex min-h-[44px] items-center text-sm font-[400] text-foreground hover:text-hp-bright transition-colors duration-150 underline-animate"
                >
                  {item.label}
                </Link>
            ))}
          </nav>

          {/* Secondary booking remains visible next to the sky-blue text action. */}
          <div className="hidden min-[1100px]:flex shrink-0 items-center gap-3">
            <Link
              href="/assessment"
              className="inline-flex min-h-[44px] items-center text-sm text-muted-foreground hover:text-hp-bright transition-colors duration-150"
            >
              Take the Free Assessment
            </Link>
            <WhatsAppButton location="header_desktop" size="default" variant="default" className="px-3 xl:px-5">
              Text me
            </WhatsAppButton>
            <BookCallButton
              location="header_desktop"
              size="default"
              className="px-3 xl:px-5 border border-hairline-strong bg-transparent text-foreground hover:border-hp-electric hover:bg-hp-soft hover:text-foreground"
            >
              Book Free Strategy Call
            </BookCallButton>
          </div>

          {/* Mobile, compact CTAs always visible, plus hamburger for nav */}
          <div className="flex shrink-0 items-center gap-1 min-[1100px]:hidden">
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
                  className="text-foreground hover:text-hp-bright h-11 w-11 min-h-[44px] min-w-[44px]"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="w-[260px] sm:w-[300px] bg-card text-foreground border-l border-border overflow-y-auto"
              >
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 p-4">
                  <Link href="/" className="flex items-center mb-6">
                    <div className="flex items-center gap-2">
                      <Image
                        src="/img-64.webp"
                        alt=""
                        width={32}
                        height={32}
                        className="rounded-full object-cover outline outline-1 -outline-offset-1 outline-ink/10"
                      />
                      <span className="font-medium text-sm text-foreground font-display">
                        The Armchair Futurist
                      </span>
                    </div>
                  </Link>
                  {navItems.map((item) => (
                      <Link
                        key={item.label}
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center gap-2 text-sm font-[400] text-foreground hover:text-hp-bright transition-colors"
                      >
                        {item.label}
                      </Link>
                  ))}
                  <Link
                    href="/assessment"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm font-medium text-hp-bright hover:text-foreground transition-colors mt-2"
                  >
                    Take the Free Assessment
                  </Link>
                  <a
                    href={WHATSAPP_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 text-sm text-muted-foreground hover:text-hp-bright transition-colors"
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


