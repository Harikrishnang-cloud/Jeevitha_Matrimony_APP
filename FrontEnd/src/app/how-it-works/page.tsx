import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "How It Works | Jeevitha Matrimony",
  description:
    "See how easy it is to create a verified profile, discover compatible Kerala matches, and start your journey on Jeevitha.",
};

const STEPS = [
  {
    step: "01",
    title: "Create & Verify Your Profile",
    description:
      "Sign up in minutes with your details, photos, and preferences. Quick ID verification builds instant trust.",
  },
  {
    step: "02",
    title: "Discover Compatible Matches",
    description:
      "Browse daily curated recommendations and compatibility scores tailored to your values, lifestyle, and goals.",
  },
  {
    step: "03",
    title: "Send Interest & Start Chatting",
    description:
      "Connect with profiles you resonate with and start private, end-to-end encrypted conversations at your pace.",
  },
  {
    step: "04",
    title: "Involve Family & Begin Forever",
    description:
      "When you feel the right spark, share profiles seamlessly with family and take the next step together.",
  },
] as const;

export default function HowItWorksPage() {
  return (
    <main className="w-full bg-white">
      <section className="w-full bg-gradient-to-b from-[#FDF4F8] to-white py-14 sm:py-20 lg:py-24">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-16">
          <div className="max-w-xl">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              How It Works
            </p>
            <h1 className="mt-3 text-3xl font-bold leading-[1.15] tracking-tight text-magenta sm:text-5xl">
              Discover Someone Who{" "}
              <span className="text-plum">Completes Your Story.</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Explore meaningful profiles, discover shared interests and find
              someone who matches your values and dreams. With Jeevitha, every
              profile is a new possibility and every connection could be the
              beginning of forever.
            </p>

            <div className="mt-8 space-y-4">
              {STEPS.map((item) => (
                <div
                  key={item.step}
                  className="flex items-start gap-4 rounded-2xl border border-plum/10 bg-white p-4 shadow-[0_6px_20px_-12px_rgba(118,0,71,0.12)] sm:p-5"
                >
                  <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-plum text-sm font-bold text-white">
                    {item.step}
                  </span>
                  <div>
                    <h2 className="text-base font-bold text-plum sm:text-lg">
                      {item.title}
                    </h2>
                    <p className="mt-1 text-sm leading-relaxed text-charcoal/80">
                      {item.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <Link
                href="/"
                className="inline-flex items-center justify-center rounded-full border border-plum/30 px-6 py-3 text-sm font-semibold text-plum transition-colors duration-200 hover:border-plum hover:bg-plum/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                Back to Home
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/jeevitha-discover-mockup.png"
              alt="Jeevitha Matrimony profile discovery preview"
              width={737}
              height={1024}
              priority
              sizes="(max-width: 1024px) 85vw, 420px"
              className="h-auto w-full max-w-[300px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[380px] lg:max-w-[420px]"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
