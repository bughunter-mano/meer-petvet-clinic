import React from "react";
import { MapPin, PhoneCall, Mail } from "lucide-react";
import { InstagramIcon } from "./SocialIcons";
import {
  CLINIC_ADDRESS_SHORT,
  CLINIC_MAPS_URL,
  CLINIC_PHONE_DISPLAY,
  CLINIC_PHONE_RAW,
  CLINIC_SOCIALS,
} from "@/lib/clinic-data";

export function TopStatusBar() {
  return (
    <div className="w-full border-b border-white/10 bg-[#0F4C5C] text-white">
      <div className="flex w-full flex-wrap items-center justify-between gap-2 px-4 py-2 text-xs sm:px-8 lg:px-12 xl:px-16">
        <div className="flex items-center gap-2.5">
          <span className="h-2 w-2 rounded-full bg-emerald-400" />
          <span className="font-medium text-white">
            Healthy Pets, Happy Lives • Dogs &amp; Cats Under One Roof
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <a
            href={CLINIC_MAPS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-white/90 transition hover:text-white"
          >
            <MapPin className="h-3.5 w-3.5 text-[#E07A5F]" />
            <span>{CLINIC_ADDRESS_SHORT}</span>
          </a>

          <a
            href={CLINIC_SOCIALS.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1 text-white/85 transition hover:text-white md:inline-flex"
            aria-label="Meer Pet Vet Clinic Instagram"
          >
            <InstagramIcon className="h-3.5 w-3.5 text-[#E07A5F]" />
            <span>{CLINIC_SOCIALS.instagramHandle}</span>
          </a>

          <a
            href={CLINIC_SOCIALS.emailUrl}
            className="hidden items-center gap-1 text-white/85 transition hover:text-white lg:inline-flex"
          >
            <Mail className="h-3.5 w-3.5 text-[#E07A5F]" />
            <span>{CLINIC_SOCIALS.email}</span>
          </a>

          <a
            href={`tel:${CLINIC_PHONE_RAW}`}
            className="inline-flex items-center gap-1.5 rounded-md bg-[#E07A5F] px-2.5 py-1 font-semibold text-white transition hover:bg-[#c96449]"
          >
            <PhoneCall className="h-3.5 w-3.5" />
            <span>Call / WhatsApp: {CLINIC_PHONE_DISPLAY}</span>
          </a>
        </div>
      </div>
    </div>
  );
}
