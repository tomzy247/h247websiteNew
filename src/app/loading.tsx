"use client";

import Image from "next/image";

export default function Loading() {
  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-white"
      role="status"
      aria-live="polite"
      aria-label="Loading page"
    >
      <div className="flex flex-col items-center gap-4">
        <div className="relative h-14 w-36 motion-safe:animate-pulse">
          <Image
            src="/haul247-logo.png"
            alt="Haul247"
            fill
            priority
            className="object-contain"
            sizes="144px"
          />
        </div>
        <span className="text-xs tracking-[0.12em] text-[#1C4863]">Loading...</span>
      </div>
    </div>
  );
}
