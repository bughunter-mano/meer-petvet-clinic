"use client";

import React, { useState } from "react";
import { ImagePlus } from "lucide-react";

interface ClinicPhotoProps {
  src?: string | null;
  alt: string;
  slotLabel: string;
  fileHint: string;
  className?: string;
  objectFit?: "cover" | "contain";
}

export function ClinicPhoto({
  src,
  alt,
  slotLabel,
  fileHint,
  className = "h-full w-full",
  objectFit = "cover",
}: ClinicPhotoProps) {
  const [failed, setFailed] = useState(false);

  if (src && !failed) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        onError={() => setFailed(true)}
        className={`${objectFit === "contain" ? "object-contain" : "object-cover"} ${className}`}
      />
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center bg-[#EEF2F3] p-5 text-center text-slate-600 ${className}`}
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-300 bg-white text-[#0F4C5C]">
        <ImagePlus className="h-5 w-5" />
      </div>
      <p className="mt-2.5 text-sm font-semibold text-[#1E293B]">{slotLabel}</p>
      <p className="mt-1 max-w-xs text-xs text-slate-500">
        Save photo at{" "}
        <code className="rounded bg-white px-1.5 py-0.5 font-mono text-[11px] text-[#0F4C5C]">
          {fileHint}
        </code>
      </p>
    </div>
  );
}
