import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { EyeOff, Lock, ShieldAlert, UserCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Privacy & Safety | Jeevitha Matrimony",
  description:
    "Explore how Jeevitha Matrimony protects your personal data, photos, and private conversations.",
};

const SAFETY_CONTROLS = [
  {
    icon: Lock,
    title: "End-to-End Encrypted Chats",
    description:
      "Your messages stay strictly between you and your match, protected with modern encryption.",
  },
  {
    icon: EyeOff,
    title: "Photo & Contact Visibility",
    description:
      "Choose whether your photos and phone number are visible only to accepted matches or approved requests.",
  },
  {
    icon: UserCheck,
    title: "Consent-First Connections",
    description:
      "No unwanted messages—conversations open only after both members express mutual interest.",
  },
  {
    icon: ShieldAlert,
    title: "Instant Block & Report",
    description:
      "One-tap block and report tools give you full control over your comfort and safety at all times.",
  },
] as const;

export default function PrivacySafetyPage() {
  return (
    <main className="w-full bg-white">
      <section className="w-full bg-gradient-to-b from-[#FDF4F8] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <Image
              src="/images/jeevitha-chat-mockup.png"
              alt="Jeevitha encrypted chat and privacy controls"
              width={841}
              height={936}
              priority
              sizes="(max-width: 1024px) 85vw, 430px"
              className="h-auto w-full max-w-[320px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[390px] lg:max-w-[430px]"
            />
          </div>

          <div className="order-1 max-w-xl lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              Privacy &amp; Safety
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-magenta sm:text-5xl">
              Your Journey,{" "}
              <span className="text-plum">Always Under Your Control.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Privacy is at the heart of Jeevitha. From who sees your photos to
              how your conversations are secured, every feature is built to keep
              you safe and respected.
            </p>
            <div className="mt-8">
              <Link
                href="/verified-profiles"
                className="inline-flex items-center justify-center rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                See Verification Process
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {SAFETY_CONTROLS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-plum/10 bg-[#FDF4F8]/50 p-6 transition-shadow duration-200 hover:shadow-[0_12px_28px_-12px_rgba(118,0,71,0.16)]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-plum/10 text-plum">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h2 className="mt-4 text-lg font-bold text-plum">
                    {item.title}
                  </h2>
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
