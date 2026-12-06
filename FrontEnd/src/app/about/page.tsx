import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HeartHandshake, ShieldCheck, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "About | Jeevitha Matrimony",
  description:
    "Learn how Jeevitha Matrimony connects verified Kerala individuals and families for lifelong commitments.",
};

const CORE_VALUES = [
  {
    icon: ShieldCheck,
    title: "Trust & Verification",
    description:
      "Every profile goes through multi-step identity and phone verification so families can connect with complete confidence.",
  },
  {
    icon: HeartHandshake,
    title: "Rooted in Kerala Values",
    description:
      "Built for Malayali traditions while embracing modern expectations — respecting both personal compatibility and family harmony.",
  },
  {
    icon: Sparkles,
    title: "Thoughtful Matchmaking",
    description:
      "Curated recommendations focused on shared life goals, education, lifestyle, and cultural compatibility.",
  },
] as const;

export default function AboutPage() {
  return (
    <main className="w-full bg-white">
      {/* Hero / Story Section */}
      <section className="w-full bg-gradient-to-b from-[#FDF4F8] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              About Jeevitha
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-magenta sm:text-5xl">
              Find Your Life Partner.{" "}
              <span className="text-plum">Begin Your Forever with Jeevitha</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Marriage is a lifelong journey, and it begins with the right
              partner. Jeevitha is crafted specifically for the Kerala community
              — bringing together verified profiles, respectful conversations,
              and modern matchmaking in one trusted space.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                Explore Features
              </Link>
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center rounded-full border border-plum/30 px-6 py-3 text-sm font-semibold text-plum transition-colors duration-200 hover:border-plum hover:bg-plum/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                How It Works
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/jeevitha-app-mockup.png"
              alt="Jeevitha Matrimony mobile app overview"
              width={769}
              height={885}
              priority
              sizes="(max-width: 1024px) 85vw, 440px"
              className="h-auto w-full max-w-[320px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[400px] lg:max-w-[440px]"
            />
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              Our Promise
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-plum sm:text-4xl">
              Built on Respect, Privacy &amp; Authenticity
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CORE_VALUES.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-plum/10 bg-[#FDF4F8]/50 p-6 transition-shadow duration-200 hover:shadow-[0_12px_28px_-12px_rgba(118,0,71,0.16)]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-plum/10 text-plum">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-plum">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
