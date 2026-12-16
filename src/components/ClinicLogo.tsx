import React from "react";

interface ClinicLogoProps {
  className?: string;
}

export function ClinicLogo({ className = "w-auto" }: ClinicLogoProps) {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <svg
        width="42"
        height="42"
        viewBox="0 0 44 44"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer rounded clinical badge */}
        <rect
          x="2"
          y="2"
          width="40"
          height="40"
          rx="12"
          fill="#0F4C5C"
        />
        {/* Subtle medical cross */}
        <path
          d="M19 8.5C19 7.67157 19.6716 7 20.5 7H23.5C24.3284 7 25 7.67157 25 8.5V19H35.5C36.3284 19 37 19.6716 37 20.5V23.5C37 24.3284 36.3284 25 35.5 25H25V35.5C25 36.3284 24.3284 37 23.5 37H20.5C19.6716 37 19 36.3284 19 35.5V25H8.5C7.67157 25 7 24.3284 7 23.5V20.5C7 19.6716 7.67157 19 8.5 19H19V8.5Z"
          fill="#FFFFFF"
          fillOpacity="0.18"
        />
        {/* Minimalist feline silhouette inside medical shield */}
        <path
          d="M15.2 17.5L17.4 13.6C17.75 12.98 18.67 13.06 18.9 13.73L19.8 16.35C21.2 16.02 22.8 16.02 24.2 16.35L25.1 13.73C25.33 13.06 26.25 12.98 26.6 13.6L28.8 17.5C29.95 19.12 30.5 21.02 30.5 22.95C30.5 27.6 26.7 31 22 31C17.3 31 13.5 27.6 13.5 22.95C13.5 21.02 14.05 19.12 15.2 17.5Z"
          fill="#FFFFFF"
        />
        {/* Minimalist nose / terracotta clinical heart-paw accent */}
        <circle cx="22" cy="24.2" r="2.1" fill="#E07A5F" />
        <circle cx="18.6" cy="21.4" r="1.15" fill="#0F4C5C" />
        <circle cx="25.4" cy="21.4" r="1.15" fill="#0F4C5C" />
      </svg>
      <div className="flex flex-col leading-tight">
        <span className="font-heading text-lg font-bold tracking-tight text-[#0F4C5C]">
          Meer PetVet
        </span>
        <span className="mt-0.5 text-[11px] font-medium tracking-wider text-slate-500 uppercase">
          Clinic • Peshawar
        </span>
      </div>
    </div>
  );
}
