"use client";

import Image, { ImageProps } from "next/image";
import { useState, useCallback } from "react";

type Props = Omit<ImageProps, "src"> & {
  srcPrimary: string;
  srcFallback?: string; // optional second try
  srcDefault?: string;  // final fallback (defaults to /placeholder.svg)
};

export default function RemoteImage({ srcPrimary, srcFallback, srcDefault = "/placeholder.svg", alt, ...rest }: Props) {
  const [stage, setStage] = useState<"primary" | "fallback" | "default">("primary");

  const src = stage === "primary" ? srcPrimary : stage === "fallback" ? (srcFallback ?? srcDefault) : srcDefault;
  const isRemote = /^https?:\/\//i.test(src);

  const handleError = useCallback(() => {
    setStage((s) => (s === "primary" ? "fallback" : "default"));
  }, []);

  return (
    <Image
      alt={alt}
      src={src}
      onError={handleError}
      unoptimized={isRemote}
      {...(isRemote ? { referrerPolicy: "no-referrer" as const } : {})}
      {...rest}
    />
  );
}
