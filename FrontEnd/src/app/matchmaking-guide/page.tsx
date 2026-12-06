import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Compass, Heart, MessageSquare, Sparkles } from "lucide-react";

export const metadata: Metadata = {
  title: "Matchmaking Guide | Jeevitha Matrimony",
  description:
    "Practical tips for creating an authentic profile, discovering compatible matches, and starting meaningful conversations on Jeevitha.",
};

const GUIDE_TIPS = [
  {
    icon: Sparkles,
    title: "Craft an Authentic Profile",
    description:
      "Share clear, recent photos and write honestly about your values, lifestyle, and what matters most to you in a partner.",
  },
  {
    icon: Compass,
    title: "Set Thoughtful Preferences",
    description:
      "Balance must-have values with openness—many great matches come from shared life goals beyond strict checklists.",
  },
  {
    icon: MessageSquare,
    title: "Start Warm Conversations",
    description:
      "Reference a shared interest or hobby from their profile to break the ice naturally and respectfully.",
  },
  {
    icon: Heart,
    title: "Involve Family at the Right Time",
    description:
      "Once you build genuine rapport, bring your families together smoothly to take the next step with confidence.",
  },
] as const;

export default function MatchmakingGuidePage() {
  return (
    <main className="w-full bg-white">
      <section className="w-full bg-gradient-to-b from-[#FDF4F8] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              Matchmaking Guide
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-magenta sm:text-5xl">
              Your Guide to{" "}
              <span className="text-plum">Meaningful Connections.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Whether you are searching for yourself or alongside your family,
              these simple steps help you stand out and connect with the right
              partner on Jeevitha.
            </p>
            <div className="mt-8">
              <Link
                href="/how-it-works"
                className="inline-flex items-center justify-center rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                See How Jeevitha Works
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/jeevitha-discover-mockup.png"
              alt="Jeevitha matchmaking guide preview"
              width={737}
              height={1024}
              priority
              sizes="(max-width: 1024px) 85vw, 400px"
              className="h-auto w-full max-w-[300px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[360px] lg:max-w-[400px]"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {GUIDE_TIPS.map((tip) => {
              const Icon = tip.icon;
              return (
                <div
                  key={tip.title}
                  className="rounded-2xl border border-plum/10 bg-[#FDF4F8]/50 p-6 transition-shadow duration-200 hover:shadow-[0_12px_28px_-12px_rgba(118,0,71,0.16)]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-plum/10 text-plum">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-plum">
                    {tip.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {tip.description}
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
