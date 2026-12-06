import Image from "next/image";
import { HeartHandshake, Lock, ShieldCheck, Sparkles } from "lucide-react";
import HeroWallpaperSwiper from "@/components/HeroWallpaperSwiper";

const WHY_CHOOSE_SPECS = [
  {
    icon: ShieldCheck,
    title: "100% Verified Kerala Profiles",
    description:
      "Multi-step identity and phone verification ensures every profile you meet is genuine and trustworthy.",
  },
  {
    icon: Sparkles,
    title: "Smart Compatibility Matching",
    description:
      "Intelligent match scores across shared values, lifestyle, education, and family preferences.",
  },
  {
    icon: Lock,
    title: "Privacy-First & Encrypted",
    description:
      "End-to-end encrypted chats with granular controls over photo visibility and contact sharing.",
  },
  {
    icon: HeartHandshake,
    title: "Built for Individuals & Families",
    description:
      "Thoughtfully designed for modern Malayalis and their families across Kerala and worldwide.",
  },
] as const;

export default function Home() {
  return (
    <main className="w-full bg-white">
      <HeroWallpaperSwiper />

      {/* 2nd Section: About / App Showcase */}
      <section
        id="about"
        className="scroll-mt-24 w-full bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">
          {/* Left: Heading & Description */}
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold leading-[1.14] tracking-tight text-magenta sm:text-5xl lg:text-[3.25rem]">
              Find Your Life Partner.{" "}
              <span className="text-plum">Begin Your Forever with Jeevitha</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Marriage is a lifelong journey, and it begins with the right
              partner. Jeevitha helps you find yours from trusted, verified
              profiles across Kerala — a modern platform created for meaningful,
              lifelong commitments.
            </p>
          </div>

          {/* Right: Jeevitha Mobile App Mockup */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/jeevitha-app-mockup.png"
              alt="Jeevitha Matrimony mobile app preview"
              width={769}
              height={885}
              sizes="(max-width: 1024px) 90vw, 460px"
              className="h-auto w-full max-w-[380px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[430px] lg:max-w-[460px]"
            />
          </div>
        </div>
      </section>

      {/* 3rd Section: Features / Conversation Showcase */}
      <section
        id="features"
        className="scroll-mt-24 w-full bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">
          {/* Left: Jeevitha Chat App Mockup */}
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <Image
              src="/images/jeevitha-chat-mockup.png"
              alt="Jeevitha Matrimony secure chat experience"
              width={841}
              height={936}
              sizes="(max-width: 1024px) 90vw, 460px"
              className="h-auto w-full max-w-[380px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[430px] lg:max-w-[460px]"
            />
          </div>

          {/* Right: Heading & Description */}
          <div className="order-1 max-w-xl lg:order-2">
            <h2 className="text-4xl font-bold leading-[1.14] tracking-tight text-magenta sm:text-5xl lg:text-[3.25rem]">
              Every Connection Begins with a{" "}
              <span className="text-plum">Conversation.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Break the ice, share your thoughts and get to know someone
              special. With Jeevitha, meaningful conversations bring two hearts
              closer and turn a simple connection into something beautiful.
            </p>
          </div>
        </div>
      </section>

      {/* 4th Section: How It Works / Discover Showcase */}
      <section
        id="how-it-works"
        className="scroll-mt-24 w-full bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">
          {/* Left: Heading & Description */}
          <div className="max-w-xl">
            <h2 className="text-4xl font-bold leading-[1.14] tracking-tight text-magenta sm:text-5xl lg:text-[3.25rem]">
              Discover Someone Who{" "}
              <span className="text-plum">Completes Your Story.</span>
            </h2>
            <p className="mt-6 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Explore meaningful profiles, discover shared interests and find
              someone who matches your values and dreams. With Jeevitha, every
              profile is a new possibility and every connection could be the
              beginning of forever.
            </p>
          </div>

          {/* Right: Jeevitha Discover App Mockup */}
          <div className="flex justify-center lg:justify-end">
            <Image
              src="/images/jeevitha-discover-mockup.png"
              alt="Jeevitha Matrimony profile discovery preview"
              width={737}
              height={1024}
              sizes="(max-width: 1024px) 90vw, 420px"
              className="h-auto w-full max-w-[340px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[380px] lg:max-w-[420px]"
            />
          </div>
        </div>
      </section>
      {/* 5th Section: Why Choose Jeevitha */}
      <section
        id="why-jeevitha"
        className="scroll-mt-24 w-full bg-white py-20 sm:py-24 lg:py-28"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-6 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-16">
          {/* Left: Jeevitha Matches App Mockup */}
          <div className="order-2 flex justify-center lg:order-1 lg:justify-start">
            <Image
              src="/images/jeevitha-why-mockup.png"
              alt="Jeevitha Matrimony verified matches and compatibility preview"
              width={807}
              height={918}
              sizes="(max-width: 1024px) 90vw, 460px"
              className="h-auto w-full max-w-[380px] object-contain drop-shadow-[0_20px_38px_rgba(118,0,71,0.14)] sm:max-w-[430px] lg:max-w-[460px]"
            />
          </div>

          {/* Right: Heading & Specifications */}
          <div className="order-1 max-w-xl lg:order-2">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold sm:text-sm">
              Why Choose Jeevitha
            </p>
            <h2 className="mt-3 text-4xl font-bold leading-[1.14] tracking-tight text-magenta sm:text-5xl lg:text-[3rem]">
              Crafted for Trust,{" "}
              <span className="text-plum">Compatibility &amp; Forever.</span>
            </h2>
            <p className="mt-5 text-base leading-relaxed text-charcoal/85 sm:text-lg">
              Designed from the ground up for Kerala&apos;s values and modern
              expectations, Jeevitha blends authenticity with effortless
              discovery.
            </p>

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {WHY_CHOOSE_SPECS.map((spec) => {
                const Icon = spec.icon;
                return (
                  <div
                    key={spec.title}
                    className="rounded-2xl border border-plum/10 bg-white p-5 shadow-[0_8px_24px_-12px_rgba(118,0,71,0.12)] transition-shadow duration-200 hover:shadow-[0_12px_28px_-10px_rgba(118,0,71,0.18)]"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-plum/8 text-plum">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="mt-3.5 text-base font-bold text-plum">
                      {spec.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-charcoal/80">
                      {spec.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
