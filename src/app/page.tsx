import React from "react";
import { HomeClient } from "@/components/HomeClient";
import { getClinicMedia } from "@/lib/server-images";

export const dynamic = "force-dynamic";

export default function HomePage() {
  const clinicMedia = getClinicMedia();
  return <HomeClient clinicMedia={clinicMedia} />;
}
