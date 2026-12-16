"use client";

import React, { useState } from "react";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { ClinicGallerySection } from "@/components/ClinicGallerySection";
import { ServicesBentoGrid } from "@/components/ServicesBentoGrid";
import { AiPetScanner } from "@/components/AiPetScanner";
import { DoctorProfileSection } from "@/components/DoctorProfileSection";
import { AppointmentSection } from "@/components/AppointmentSection";
import { LocationFaqFooter } from "@/components/LocationFaqFooter";
import { BookingModal } from "@/components/BookingModal";
import type { BookingInitialValues } from "@/components/BookingForm";
import type { PetType } from "@/lib/clinic-data";
import type { ClinicMedia } from "@/lib/server-images";

interface HomeClientProps {
  clinicMedia: ClinicMedia;
}

export function HomeClient({ clinicMedia }: HomeClientProps) {
  const [bookingModalOpen, setBookingModalOpen] = useState(false);
  const [bookingPreset, setBookingPreset] = useState<BookingInitialValues>({});

  const openBookingModal = (
    preselectedService?: string,
    preselectedSlot?: string,
    preselectedPetType?: PetType
  ) => {
    setBookingPreset({
      service: preselectedService,
      timeSlot: preselectedSlot,
      petType: preselectedPetType,
    });
    setBookingModalOpen(true);
  };

  return (
    <div className="flex min-h-screen w-full flex-col bg-[#FAF9F6] text-[#1E293B]">
      <Navbar onOpenBooking={(service) => openBookingModal(service)} />

      <main className="w-full flex-1">
        <HeroSection
          onOpenBooking={(service) => openBookingModal(service)}
          heroVideo={clinicMedia.heroVideo}
          heroSlides={clinicMedia.heroSlides}
        />

        <ClinicGallerySection photos={clinicMedia.galleryPhotos} />

        <ServicesBentoGrid
          onSelectServiceForBooking={(serviceTitle) =>
            openBookingModal(serviceTitle)
          }
        />

        <AiPetScanner
          onBookFromTriage={(petType) =>
            openBookingModal("Feline Medicine & Cat Care", undefined, petType)
          }
        />

        <DoctorProfileSection
          onOpenBooking={(service) => openBookingModal(service)}
          doctorImageSrc={clinicMedia.doctorImage}
          clinicRoomImageSrc={clinicMedia.clinicRoomImage}
        />

        <AppointmentSection initialValues={bookingPreset} />

        <LocationFaqFooter />
      </main>

      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        initialValues={bookingPreset}
      />
    </div>
  );
}
