import Image from "next/image";
import type { SeasonOrnamentAsset } from "@/lib/season-ornament-assets";

type SeasonOrnamentPhotoProps = {
  asset: SeasonOrnamentAsset;
  className?: string;
  priority?: boolean;
};

export function SeasonOrnamentPhoto({
  asset,
  className = "",
  priority = false,
}: SeasonOrnamentPhotoProps) {
  return (
    <Image
      src={asset.src}
      alt=""
      width={asset.width}
      height={asset.height}
      sizes="(max-width: 1023px) 0px, 160px"
      priority={priority}
      unoptimized
      draggable={false}
      aria-hidden
      className={`season-ornament-photo h-auto w-full max-w-full ${className}`.trim()}
    />
  );
}