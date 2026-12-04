import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { SeasonLogoHat } from "@/components/season/season-logo-hat";
import { isSeasonDesignEnabled } from "@/lib/season-design";

function FooterHeading({ children }: { children: ReactNode }) {
  return (
    <p className="text-xs font-semibold uppercase tracking-wide text-white/55">
      {children}
    </p>
  );
}

export function SiteFooter() {
  const seasonDesign = isSeasonDesignEnabled();

  return (
    <footer className="bg-[#1C4863] text-white" id="site-footer">
      {seasonDesign ? <div className="snow-cap festive-only block" aria-hidden /> : null}
      <div className="mx-auto w-full max-w-[1280px] px-6 py-14 md:py-16 !pb-8">
        <div className="flex flex-col gap-12 lg:flex-row lg:gap-16">
          <div className="max-w-md shrink-0 lg:w-[36%] max-w-[390px] pr-15">
            <div className="relative w-fit" id="footer-logo-link">
              <Image
                src="/images/whiteLogo.png"
                alt="Haul247"
                width={284}
                height={174}
                quality={90}
                sizes="(max-width: 768px) 200px, 284px"
                className="h-12 w-auto object-contain object-left md:h-14"
              />
              <SeasonLogoHat />
            </div>
            <p className="mt-6 text-xl font-semibold leading-snug md:text-[25px]">
              Haul247 Innovative Technologies Ltd.
            </p>
            <p className="mt-4 text-sm leading-relaxed text-white max-w-[340px]">
              Haul247 is Africa&apos;s leading provider of enabling
              infrastructure powering the sourcing and distribution of physical
              goods and commodities.
            </p>
          </div>
          {/* <div className="flex flex-col gap-12 lg:flex-row lg:gap-16"> */}
            <div className="flex flex-col gap-12">
              <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3">
                <div className="flex flex-col gap-10">
                  <div>
                    <FooterHeading>Connect</FooterHeading>
                    <ul className="mt-4 space-y-3 text-sm">
                      <li>
                        <a
                          href="https://www.instagram.com/haul247.co"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white transition hover:text-white"
                        >
                          Instagram
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://x.com/haul247"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white transition hover:text-white"
                        >
                          Twitter
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://web.facebook.com/profile.php?id=61557076491865"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white transition hover:text-white"
                        >
                          Facebook
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://www.linkedin.com/company/haul-247"
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-white transition hover:text-white"
                        >
                          LinkedIn
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-10">
                  <div>
                    <FooterHeading>Solutions</FooterHeading>
                    <ul className="mt-4 space-y-3 text-sm">
                      <li>
                        <Link
                          href="/solutions/warehouse"
                          className="text-white transition hover:text-white"
                        >
                          Warehousing
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/solutions/haulage"
                          className="text-white transition hover:text-white"
                        >
                          Haulage
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/solutions/dedicated"
                          className="text-white transition hover:text-white"
                        >
                          Dedicated Assets
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/solutions/port"
                          className="text-white transition hover:text-white"
                        >
                          Port Operations
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="col-span-2 flex flex-col gap-10 md:col-span-1">
                  <div>
                    <FooterHeading>Become a Partner</FooterHeading>
                    <ul className="mt-4 space-y-3 text-sm">
                      <li>
                        <Link
                          href="/partners#truck-form"
                          className="text-white transition hover:text-white"
                        >
                          Truck Assets
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/partners#warehouse-form"
                          className="text-white transition hover:text-white"
                        >
                          Warehouse Assets
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
              <div className="grid flex-1 grid-cols-2 gap-x-8 gap-y-10 md:grid-cols-3">
                <div className="flex flex-col gap-10">
                  <div>
                    <FooterHeading>About</FooterHeading>
                    <ul className="mt-4 space-y-3 text-sm">
                      <li>
                        <Link
                          href="/careers"
                          className="text-white transition hover:text-white"
                        >
                          Careers
                        </Link>
                      </li>
                      <li>
                        <Link
                          href="/about#super-team"
                          className="text-white transition hover:text-white"
                        >
                          Team
                        </Link>
                      </li>
                      {/* <li>
                        <Link
                          href="/about#our-impact"
                          className="text-white transition hover:text-white"
                        >
                          Our Impact
                        </Link>
                      </li> */}
                      <li>
                        <Link
                          href="/terms-privacy"
                          className="text-white transition hover:text-white"
                        >
                          Terms &amp; Privacy
                        </Link>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="flex flex-col gap-10">
                  <div>
                    <FooterHeading>Support Line</FooterHeading>
                    <ul className="mt-4 space-y-3 text-sm text-white">
                      <li>
                        <a href="tel:+2349010003247" className="hover:text-white">
                          Call: +2349010003247
                        </a>
                      </li>
                      <li>
                        <a
                          href="mailto:service@haul247.co"
                          className="hover:text-white"
                        >
                          Email: service@haul247.co
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>

                <div className="col-span-2 flex flex-col gap-10 md:col-span-1">
                  <div>
                    <FooterHeading>Company Address</FooterHeading>
                    <p className="mt-4 text-sm leading-relaxed text-white">
                      4th Floor, 1 Engineering Close, Victoria Island 101241, Lagos State, Nigeria
                    </p>
                  </div>
                </div>
              </div>
            </div>
           
          {/* </div> */}
        </div>
      </div>

      <div className="border-t border-white/80">
        {seasonDesign ? (
          <p className="xmas-greeting festive-only block mx-auto max-w-6xl px-6 pt-6 text-center text-sm">
            <span className="star xmas-twinkle mr-2" aria-hidden>
              &#10022;
            </span>
            Merry Christmas and a prosperous New Year from the Haul247 team.
            <span className="star xmas-twinkle xmas-twinkle--delayed ml-2" aria-hidden>
              &#10022;
            </span>
          </p>
        ) : null}
        <p className="mx-auto max-w-6xl px-6 py-6 text-center text-xs leading-relaxed text-white">
          © 2026 Haul247. All rights reserved. Haul247.co is a registered
          trademark of Haul247. All other marks, names, and logos mentioned
          herein are the property of their respective owners.
        </p>
      </div>
    </footer>
  );
}
