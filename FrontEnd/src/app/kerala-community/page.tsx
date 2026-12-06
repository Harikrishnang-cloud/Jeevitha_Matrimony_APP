import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Globe2, HeartHandshake, MapPin, Users } from "lucide-react";

export const metadata: Metadata = {
  title: "Kerala Community | Jeevitha Matrimony",
  description:
    "Connecting Malayali individuals and families across all 14 districts of Kerala and the global diaspora.",
};

const COMMUNITY_HIGHLIGHTS = [
  {
    icon: MapPin,
    title: "All 14 Districts of Kerala",
    description:
      "From Thiruvananthapuram to Kasaragod, discover matches rooted in your local culture and hometown.",
  },
  {
    icon: Globe2,
    title: "Global Malayali Diaspora",
    description:
      "Connect with verified Kerala professionals and families living across India, the UAE, Europe, and North America.",
  },
  {
    icon: Users,
    title: "Inclusive & Respectful",
    description:
      "Welcoming every community in Kerala with personalized filters that respect individual and family preferences.",
  },
  {
    icon: HeartHandshake,
    title: "Modern Values, Timeless Bonds",
    description:
      "Designed for today's generation while honoring the warmth and closeness of Kerala family traditions.",
  },
] as const;

export default function KeralaCommunityPage() {
  return (
    <main className="w-full bg-white">
      <section className="w-full bg-gradient-to-b from-[#FDF4F8] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              Kerala Community
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-magenta sm:text-5xl">
              Crafted for{" "}
              <span className="text-plum">Malayalis Everywhere.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Whether your family is based in Kochi, Kozhikode, Thrissur,
              Kottayam, or abroad, Jeevitha brings the Kerala community together
              on one trusted matrimony platform.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/about"
                className="inline-flex items-center justify-center rounded-full bg-plum px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors duration-200 hover:bg-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                About Jeevitha
              </Link>
              <Link
                href="/features"
                className="inline-flex items-center justify-center rounded-full border border-plum/30 px-6 py-3 text-sm font-semibold text-plum transition-colors duration-200 hover:border-plum hover:bg-plum/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                Explore Features
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/jeevitha-app-mockup.png"
              alt="Jeevitha Kerala community app preview"
              width={769}
              height={885}
              priority
              sizes="(max-width: 1024px) 85vw, 430px"
              className="h-auto w-full max-w-[320px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[390px] lg:max-w-[430px]"
            />
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-14 sm:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-8 lg:px-16">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {COMMUNITY_HIGHLIGHTS.map((item) => {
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
