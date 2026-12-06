import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";

const EXPLORE_LINKS = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Features", href: "/features" },
  { label: "How It Works", href: "/how-it-works" },
  { label: "Why Choose Jeevitha", href: "/#why-jeevitha" },
] as const;

const TRUST_LINKS = [
  { label: "Verified Profiles", href: "/verified-profiles" },
  { label: "Privacy & Safety", href: "/privacy-safety" },
  { label: "Matchmaking Guide", href: "/matchmaking-guide" },
  { label: "About Jeevitha", href: "/about" },
  { label: "Kerala Community", href: "/kerala-community" },
] as const;

export default function Footer() {
  return (
    <footer className="w-full border-t border-magenta/15 bg-gradient-to-b from-[#FDF4F8] to-[#FCEAF2] text-charcoal">
      <div className="mx-auto max-w-7xl px-6 py-14 sm:px-10 lg:px-16 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              href="/"
              aria-label="Jeevitha Matrimony Home"
              className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-plum"
            >
              <Image
                src="/Navbar/jeevitha-logo.jpg"
                alt="Jeevitha Matrimony"
                width={1024}
                height={344}
                className="h-12 w-auto object-contain mix-blend-multiply sm:h-14"
              />
            </Link>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-charcoal/80">
              A modern, trusted matrimony platform crafted for meaningful
              connections across Kerala and the global Malayali community.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href="#app-store"
                aria-label="Download on the App Store"
                className="inline-flex items-center rounded-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                <Image
                  src="/images/app-store.png"
                  alt="Download on the App Store"
                  width={918}
                  height={271}
                  className="h-10 w-auto object-contain"
                />
              </a>
              <a
                href="#google-play"
                aria-label="Get it on Google Play"
                className="inline-flex items-center rounded-lg transition-transform duration-200 hover:scale-[1.03] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
              >
                <Image
                  src="/images/google-play.png"
                  alt="Get it on Google Play"
                  width={348}
                  height={104}
                  className="h-10 w-auto object-contain"
                />
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plum">
              Explore
            </h3>
            <ul className="mt-4 space-y-2.5">
              {EXPLORE_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-charcoal/80 transition-colors duration-200 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Trust & Legal */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plum">
              Trust &amp; Help
            </h3>
            <ul className="mt-4 space-y-2.5">
              {TRUST_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm font-medium text-charcoal/80 transition-colors duration-200 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Column */}
          <div className="lg:col-span-3">
            <h3 className="text-xs font-bold uppercase tracking-[0.18em] text-plum">
              Connect With Us
            </h3>
            <ul className="mt-4 space-y-3 text-sm text-charcoal/85">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-magenta"
                  aria-hidden="true"
                />
                <span>Kochi, Kerala, India</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail
                  className="h-4 w-4 shrink-0 text-magenta"
                  aria-hidden="true"
                />
                <a
                  href="mailto:support@jeevithamatrimony.com"
                  className="transition-colors duration-200 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                >
                  support@jeevithamatrimony.com
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-magenta"
                  aria-hidden="true"
                />
                <a
                  href="tel:+914840000000"
                  className="transition-colors duration-200 hover:text-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
                >
                  +91 484 000 0000
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-magenta/15 pt-6 text-xs text-charcoal/75 sm:flex-row">
          <p>
            &copy; 2026 Jeevitha Matrimony. All rights reserved.
          </p>
          <p className="flex flex-wrap items-center justify-center gap-1 text-center font-medium text-plum/85">
            <span>Designed, Developed &amp; Maintained by</span>
            <a
              href="https://harikrishnang.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-bold text-plum underline decoration-gold/70 transition-colors duration-200 hover:text-magenta hover:decoration-magenta focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-plum"
            >
              HARIKRISHNAN G
            </a>
          </p>
        </div>
      </div>
    </footer>
  );

}
