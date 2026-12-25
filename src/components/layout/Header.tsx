"use client";

import React from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BookCallButton } from "@/components/ui/BookCallButton";
import {
  Sheet,
  SheetContent,
  SheetClose,
  SheetTrigger,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Menu } from "lucide-react";
import Image from "next/image";

export default function Header() {
  const navItems = [
    { href: "/#services", label: "Services & pricing" },
    { href: "/concepts", label: "Concepts" },
    { href: "/about", label: "About" },
    { href: "/assessment", label: "Free assessment" },
  ];

  return (
    <header className="glass-header sticky top-0 z-50 w-full bg-lc-canvas/55 backdrop-blur-[24px] backdrop-saturate-150 [text-shadow:0_1px_8px_rgba(3,7,16,0.55)] shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_8px_32px_rgba(0,0,0,0.25)] text-lc-ink lc-dark">
      <div className="border-b border-lc-stroke/20">
        <div className="container max-w-screen-2xl mx-auto px-4 h-[72px] flex items-center justify-between gap-3">
          <Link href="/" aria-label="The Armchair Futurist" className="flex min-h-[44px] min-w-[44px] items-center gap-2.5">
            <Image
              src="/img-64.webp"
              alt="Alex Myers, The Armchair Futurist"
              width={32}
              height={32}
              className="shrink-0 rounded-full object-cover outline outline-1 -outline-offset-1 outline-lc-ink/20"
            />
            <span className="hidden font-display font-medium text-base min-[420px]:inline min-[420px]:whitespace-nowrap md:text-lg tracking-tight leading-tight text-white">
              The Armchair Futurist
            </span>
          </Link>

          <nav aria-label="Primary" className="hidden min-[1180px]:flex shrink-0 items-center gap-5 xl:gap-7">
            {navItems.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="inline-flex min-h-[44px] items-center font-mono text-base text-white hover:text-white transition-colors duration-150 underline-animate"
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="hidden min-[1180px]:flex shrink-0 items-center gap-3">
            <BookCallButton
              location="header_desktop"
              size="default"
              variant="navy"
              className="px-4 xl:px-5"
            >
              Book a call
            </BookCallButton>
          </div>

          <div className="flex shrink-0 items-center gap-2 min-[1180px]:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-white hover:text-white h-11 w-11 min-h-[44px] min-w-[44px]"
                >
                  <Menu className="h-6 w-6" />
                  <span className="sr-only">Toggle Menu</span>
                </Button>
              </SheetTrigger>
              <SheetContent
                side="right"
                className="glass-menu w-[280px] sm:w-[320px] rounded-l-hp-xl bg-lc-canvas/85 backdrop-blur-[24px] backdrop-saturate-150 [text-shadow:0_1px_10px_rgba(3,7,16,0.65)] shadow-[inset_1px_0_0_rgba(255,255,255,0.18),-12px_0_40px_rgba(0,0,0,0.45)] text-white border-l border-lc-stroke/60 overflow-y-auto lc-dark [&>button]:text-white [&>button]:opacity-100"
              >
                <SheetHeader>
                  <SheetTitle className="sr-only">Mobile Menu</SheetTitle>
                </SheetHeader>
                <div className="flex flex-col gap-4 p-4">
                  <Link href="/" className="flex items-center mb-4">
                    <div className="flex items-center gap-2.5">
                      <Image
                        src="/img-64.webp"
                        alt="Alex Myers, The Armchair Futurist"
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
                    <SheetClose asChild key={item.label}>
                      <Link
                        href={item.href}
                        className="inline-flex min-h-[44px] items-center gap-2 font-mono text-base font-semibold text-white hover:text-lc-sky transition-colors"
                      >
                        {item.label}
                      </Link>
                    </SheetClose>
                  ))}
                  <BookCallButton
                    location="header_mobile"
                    size="default"
                    variant="navy"
                    className="w-full mt-2"
                  >
                    Book a call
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
