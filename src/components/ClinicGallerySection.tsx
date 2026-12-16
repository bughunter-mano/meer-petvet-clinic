"use client";

import React from "react";
import type { GalleryPhotoItem } from "@/lib/server-images";

interface ClinicGallerySectionProps {
  photos: GalleryPhotoItem[];
}

export function ClinicGallerySection({ photos }: ClinicGallerySectionProps) {
  if (photos.length === 0) return null;

  return (
    <section
      id="gallery"
      className="w-full border-b border-slate-200 bg-white py-12 sm:py-16"
    >
      <div className="w-full px-4 sm:px-8 lg:px-12 xl:px-16">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#E07A5F] uppercase">
              Inside Meer Pet Vet Clinic
            </p>
            <h2 className="mt-1 font-heading text-2xl font-bold tracking-tight text-[#1E293B] sm:text-3xl">
              Real Care, Diagnostics &amp; Recovery Suites
            </h2>
          </div>
          <p className="text-sm text-slate-500">
            Dedicated facilities for cats and dogs under one roof
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {photos.map((photo) => (
            <div
              key={photo.src}
              className="group overflow-hidden rounded-xl border border-slate-200 bg-[#FAF9F6]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-slate-100">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={photo.src}
                  alt={photo.title}
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="px-4 py-3">
                <h3 className="font-heading text-sm font-bold text-[#1E293B]">
                  {photo.title}
                </h3>
                <p className="mt-0.5 text-xs text-slate-500">{photo.subtitle}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
