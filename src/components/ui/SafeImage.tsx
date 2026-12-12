"use client";

import { useState } from "react";
import Image, { type ImageProps } from "next/image";


interface SafeImageProps extends Omit<ImageProps, "onError"> {
  fallbackLabel?: string;
};

export function SafeImage({
  fallbackLabel = "NADIKA",
  className = "",
  alt,
  ...props
}: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full items-center justify-center bg-gradient-to-br from-[#263325] via-[#1A2228] to-[#0D1B2A] p-4 ${className}`}
      >
        <div className="text-center">
          <span className="block font-serif text-lg tracking-tight text-[#F4EFE6]/85">
            {fallbackLabel}
          </span>
          <span className="mt-1 block font-hand text-sm text-[#D98A42]/80">
            #NadikaDiAtasAwan
          </span>
        </div>
      </div>
    );
  }

  return (
    <Image
      {...props}
      alt={alt}
      className={className}
      onError={() => setHasError(true)}
    />
  );
};
