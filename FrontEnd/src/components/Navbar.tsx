"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: readonly NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
];

export default function Navbar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [isScrolled, setIsScrolled] = useState<boolean>(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 8);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-all duration-300 ease-in-out ${
        isScrolled && !isMobileMenuOpen
          ? "border-plum/10 bg-white/55 backdrop-blur-md shadow-[0_4px_24px_-8px_rgba(118,0,71,0.12)]"
          : "border-charcoal/10 bg-white"
      }`}
    >
      <div className="flex h-20 w-full items-center justify-between px-3 sm:h-24 sm:px-5 md:grid md:grid-cols-[1fr_auto_1fr] md:items-center lg:px-6">
        {/* Left: Jeevitha Logo */}
        <div className="flex items-center justify-self-start">
          <Link
            href="/"
            onClick={() => setIsMobileMenuOpen(false)}
            aria-label="Jeevitha Matrimony Home"
            className="inline-flex shrink-0 items-center rounded-md py-1 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum"
          >
            <Image
              src="/images/jeevitha-logo.jpg"
              alt="Jeevitha Matrimony"
              width={1024}
              height={344}
              priority
              className="h-12 w-auto object-contain sm:h-14 lg:h-[60px]"
            />
          </Link>
        </div>

        {/* Center: Desktop Navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden justify-self-center md:block"
        >
          <ul className="flex items-center gap-7 lg:gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`group relative inline-flex items-center py-2 text-[15px] tracking-wide transition-colors duration-200 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum ${
                      isActive
                        ? "font-semibold text-plum"
                        : "font-medium text-charcoal hover:text-plum"
                    }`}
                  >
                    <span>{item.label}</span>
                    <span
                      aria-hidden="true"
                      className={`absolute bottom-0 left-0 h-[2px] rounded-full transition-all duration-200 ${
                        isActive
                          ? "w-full bg-gold"
                          : "w-0 bg-gold/80 group-hover:w-full"
                      }`}
                    />
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Right: Desktop Login & Register + Mobile Hamburger */}
        <div className="flex items-center justify-self-end gap-3">
          <div className="hidden items-center gap-3 md:flex">
            <button
              type="button"
              className="cursor-pointer rounded-full border border-plum/35 px-5 py-2.5 text-sm font-semibold text-plum transition-colors duration-200 hover:border-plum hover:bg-plum/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              Login
            </button>
            <button
              type="button"
              className="cursor-pointer rounded-full bg-plum px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              Register
            </button>
          </div>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg text-plum transition-colors duration-200 hover:bg-plum/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum md:hidden"
          >
            {isMobileMenuOpen ? (
              <X className="h-6 w-6" aria-hidden="true" />
            ) : (
              <Menu className="h-6 w-6" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-charcoal/10 bg-white px-3 pb-5 pt-3 shadow-md sm:px-5 md:hidden"
        >
          <ul className="flex flex-col space-y-1">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3.5 py-3 text-base transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum ${
                      isActive
                        ? "bg-plum/5 font-semibold text-plum"
                        : "font-medium text-charcoal hover:bg-plum/5 hover:text-plum"
                    }`}
                  >
                    <span>{item.label}</span>
                    {isActive && (
                      <span
                        aria-hidden="true"
                        className="h-2 w-2 rounded-full bg-gold"
                      />
                    )}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="mt-4 grid grid-cols-2 gap-3 border-t border-charcoal/10 pt-4">
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="cursor-pointer rounded-full border border-plum/35 px-4 py-2.5 text-sm font-semibold text-plum transition-colors duration-200 hover:border-plum hover:bg-plum/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              Login
            </button>
            <button
              type="button"
              onClick={() => setIsMobileMenuOpen(false)}
              className="cursor-pointer rounded-full bg-plum px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              Register
            </button>
          </div>
        </nav>
      )}
    </header>
  );
}
