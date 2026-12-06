"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

interface Slide {
  src: string;
  alt: string;
}

const SLIDES: readonly Slide[] = [
  {
    src: "/Home/Home1.jpg",
    alt: "Jeevitha Matrimony couple showcase 1",
  },
  {
    src: "/Home/Home2.jpg",
    alt: "Jeevitha Matrimony couple showcase 2",
  },
];

const AUTOPLAY_INTERVAL_MS = 3000;

export default function HeroWallpaperSwiper() {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const touchStartX = useRef<number | null>(null);

  const goToNext = useCallback(() => {
    setCurrentIndex((prev) => (prev + 1) % SLIDES.length);
  }, []);

  const goToPrev = useCallback(() => {
    setCurrentIndex((prev) => (prev - 1 + SLIDES.length) % SLIDES.length);
  }, []);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (isPaused || prefersReducedMotion) return;

    const timer = window.setInterval(goToNext, AUTOPLAY_INTERVAL_MS);
    return () => window.clearInterval(timer);
  }, [isPaused, goToNext]);

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    touchStartX.current = event.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    if (touchStartX.current === null) return;
    const endX = event.changedTouches[0]?.clientX ?? touchStartX.current;
    const deltaX = endX - touchStartX.current;
    touchStartX.current = null;

    if (Math.abs(deltaX) < 40) return;
    if (deltaX < 0) {
      goToNext();
    } else {
      goToPrev();
    }
  };

  const handleKeyDown = (event: React.KeyboardEvent<HTMLElement>) => {
    if (event.key === "ArrowRight") {
      goToNext();
    } else if (event.key === "ArrowLeft") {
      goToPrev();
    }
  };

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Jeevitha Matrimony featured wallpaper"
      tabIndex={0}
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onFocus={() => setIsPaused(true)}
      onBlur={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onKeyDown={handleKeyDown}
      className="scroll-mt-24 relative h-[calc(100vh-5rem)] min-h-[500px] w-full overflow-hidden focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-gold sm:h-[calc(100vh-6rem)] lg:min-h-[600px]"
    >
      {/* Slides Track */}
      <div
        className="flex h-full w-full transition-transform duration-700 ease-out"
        style={{ transform: `translateX(-${currentIndex * 100}%)` }}
      >
        {SLIDES.map((slide, index) => (
          <div
            key={slide.src}
            aria-hidden={index !== currentIndex}
            className="relative h-full w-full shrink-0"
          >
            <Image
              src={slide.src}
              alt={slide.alt}
              fill
              priority={index === 0}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        ))}
      </div>

      {/* Subtle Readability Gradient */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/65 via-black/30 to-black/15"
      />

      {/* Hero Overlay Content */}
      <div className="pointer-events-none absolute inset-0 flex items-center px-14 sm:px-16 lg:px-20">
        <div className="max-w-2xl text-white">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-gold sm:text-sm">
            Jeevitha Matrimony
          </p>
          <h1 className="mt-3 font-serif text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Meaningful Connections for Kerala
          </h1>
          <p className="mt-4 max-w-lg text-sm text-white/90 sm:text-base lg:text-lg">
            A modern, trusted matrimony platform crafted for individuals and
            families across Kerala.
          </p>
        </div>
      </div>

      {/* Previous / Next Controls */}
      <button
        type="button"
        onClick={goToPrev}
        aria-label="Previous wallpaper"
        className="absolute left-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/20 p-2.5 text-white backdrop-blur-md transition-colors duration-200 hover:bg-plum/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:left-5 sm:p-3"
      >
        <ChevronLeft className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </button>

      <button
        type="button"
        onClick={goToNext}
        aria-label="Next wallpaper"
        className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer rounded-full bg-white/20 p-2.5 text-white backdrop-blur-md transition-colors duration-200 hover:bg-plum/80 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white sm:right-5 sm:p-3"
      >
        <ChevronRight className="h-5 w-5 sm:h-6 sm:w-6" aria-hidden="true" />
      </button>

      {/* Bottom-Right: Available On App Store & Google Play */}
      <div className="absolute bottom-14 right-4 z-10 flex flex-col items-end gap-2.5 sm:bottom-7 sm:right-8 lg:right-12">
        <p className="text-xs font-semibold uppercase tracking-[0.22em] text-white/95 drop-shadow-sm sm:text-sm">
          FIND YOUR JEEVITHA. ANYTIME, ANYWHERE.
        </p>
        <div className="flex items-center gap-3 sm:gap-4">
          <a
            href="#app-store"
            aria-label="Download on the App Store"
            className="inline-flex items-center rounded-xl transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Image
              src="/images/app-store.png"
              alt="Download on the App Store"
              width={918}
              height={271}
              className="h-11 w-auto object-contain drop-shadow-lg sm:h-14 lg:h-16"
            />
          </a>
          <a
            href="#google-play"
            aria-label="Get it on Google Play"
            className="inline-flex items-center rounded-xl transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <Image
              src="/images/google-play.png"
              alt="Get it on Google Play"
              width={348}
              height={104}
              className="h-11 w-auto object-contain drop-shadow-lg sm:h-14 lg:h-16"
            />
          </a>
        </div>
      </div>

      {/* Pagination Dots */}
      <div
        role="tablist"
        aria-label="Select wallpaper slide"
        className="absolute bottom-6 left-1/2 flex -translate-x-1/2 items-center gap-2.5"
      >
        {SLIDES.map((slide, index) => {
          const isActive = index === currentIndex;
          return (
            <button
              key={slide.src}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`Show wallpaper ${index + 1}`}
              onClick={() => setCurrentIndex(index)}
              className={`h-2.5 cursor-pointer rounded-full transition-all duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                isActive
                  ? "w-8 bg-gold"
                  : "w-2.5 bg-white/65 hover:bg-white"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
