"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useState, useSyncExternalStore } from "react";
import { HAUL_BOOK_TRUCK_EVENT } from "@/lib/season-design";
import { useSeasonDesign } from "@/components/season/season-design-provider";

const RIBBON_DISMISS_KEY = "haul-xmas-ribbon-dismissed";

function readRibbonVisibleFromStorage(): boolean {
  try {
    return sessionStorage.getItem(RIBBON_DISMISS_KEY) !== "1";
  } catch {
    return true;
  }
}

export function SeasonRibbon() {
  const seasonOn = useSeasonDesign();
  const [dismissedThisSession, setDismissedThisSession] = useState(false);
  const storageAllowsRibbon = useSyncExternalStore(
    () => () => {},
    readRibbonVisibleFromStorage,
    () => true,
  );
  const pathname = usePathname();
  const router = useRouter();

  const dismiss = useCallback(() => {
    setDismissedThisSession(true);
    try {
      sessionStorage.setItem(RIBBON_DISMISS_KEY, "1");
    } catch {
      /* ignore */
    }
  }, []);

  const onBookTruck = useCallback(
    (event: React.MouseEvent<HTMLAnchorElement>) => {
      event.preventDefault();
      window.dispatchEvent(new CustomEvent(HAUL_BOOK_TRUCK_EVENT));
      if (pathname !== "/") {
        router.push("/");
      }
    },
    [pathname, router],
  );

  const visible = seasonOn && storageAllowsRibbon && !dismissedThisSession;

  if (!visible) return null;

  return (
    <div id="xmas-ribbon" className="xmas-ribbon">
      <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-6 py-2 text-[12px] md:text-[13px]">
        <p className="min-w-0 truncate">
          <span className="star xmas-twinkle mr-2" aria-hidden>
            &#10022;
          </span>
          <span className="md:hidden">Season&apos;s greetings from Haul247.</span>
          <span className="hidden md:inline">
            Season&apos;s greetings from all of us at Haul247. Planning year-end
            deliveries? Book early to lock in truck capacity.
          </span>{" "}
          <Link
            href="/"
            className="ml-1 whitespace-nowrap"
            onClick={onBookTruck}
          >
            Book a truck
          </Link>
        </p>
        <button
          type="button"
          className="shrink-0 px-1 text-lg leading-none text-white/60 hover:text-white"
          aria-label="Dismiss season's greetings"
          onClick={dismiss}
        >
          &times;
        </button>
      </div>
    </div>
  );
}