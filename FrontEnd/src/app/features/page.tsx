import type { Metadata } from "next";
import Image from "next/image";
import {
  HeartHandshake,
  Lock,
  MessageCircleHeart,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Features | Jeevitha Matrimony",
  description:
    "Explore verified Kerala profiles, smart compatibility matching, and encrypted conversations on Jeevitha Matrimony.",
};

const FEATURE_CARDS = [
  {
    icon: ShieldCheck,
    title: "100% Verified Profiles",
    description:
      "Multi-step ID and phone verification keeps your search safe, authentic, and free from fake accounts.",
  },
  {
    icon: Sparkles,
    title: "Smart Compatibility Score",
    description:
      "AI-assisted matching highlights profiles aligned with your values, education, lifestyle, and family expectations.",
  },
  {
    icon: MessageCircleHeart,
    title: "End-to-End Encrypted Chat",
    description:
      "Break the ice in a secure, private messaging space designed for respectful and meaningful conversations.",
  },
  {
    icon: Lock,
    title: "Granular Privacy Controls",
    description:
      "Decide who can view your photos, contact details, and profile activity at every stage.",
  },
  {
    icon: SlidersHorizontal,
    title: "Kerala-First Preferences",
    description:
      "Filter effortlessly by district, profession, education, interests, and community preferences.",
  },
  {
    icon: HeartHandshake,
    title: "Family Collaboration",
    description:
      "Seamless experience for both individuals and parents looking together across Kerala and abroad.",
  },
] as const;

export default function FeaturesPage() {
  return (
    <main className="w-full bg-white">
      {/* Header + Chat Showcase */}
      <section className="w-full bg-gradient-to-b from-[#FDF4F8] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <Image
              src="/images/jeevitha-chat-mockup.png"
              alt="Jeevitha Matrimony encrypted chat preview"
              width={841}
              height={936}
              priority
              sizes="(max-width: 1024px) 85vw, 440px"
              className="h-auto w-full max-w-[320px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[400px] lg:max-w-[440px]"
            />
          </div>

          <div className="order-1 max-w-xl lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              Platform Features
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-magenta sm:text-5xl">
              Every Connection Begins with a{" "}
              <span className="text-plum">Conversation.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Break the ice, share your thoughts and get to know someone
              special. With Jeevitha, meaningful conversations bring two hearts
              closer and turn a simple connection into something beautiful.
            </p>
          </div>
        </div>
      </section>

      {/* Feature Grid */}
      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              Why Choose Jeevitha
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-plum sm:text-4xl">
              Everything You Need to Meet the One
            </h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURE_CARDS.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="rounded-2xl border border-plum/10 bg-white p-6 shadow-[0_8px_24px_-12px_rgba(118,0,71,0.12)] transition-shadow duration-200 hover:shadow-[0_14px_30px_-10px_rgba(118,0,71,0.18)]"
                >
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-plum/8 text-plum">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-lg font-bold text-plum">
                    {feature.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-charcoal/80">
                    {feature.description}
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
