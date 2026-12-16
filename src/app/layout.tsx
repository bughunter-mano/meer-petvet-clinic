import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Meer PetVet Clinic Peshawar | Premier Veterinary & Cat Care Center",
  description:
    "Compassionate, modern veterinary and specialized feline medicine in Peshawar, Pakistan. AI-assisted pet photo triage, vaccinations, diagnostics, soft-tissue surgery, and emergency care.",
  keywords: [
    "Veterinary Clinic Peshawar",
    "Cat Vet Peshawar",
    "Meer PetVet Clinic",
    "Pet Hospital Peshawar",
    "Cat Vaccination Peshawar",
    "AI Pet Symptom Checker",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${inter.variable} scroll-smooth antialiased`}
    >
      <body className="min-h-screen bg-[#FAF9F6] text-[#1E293B] selection:bg-[#0F4C5C]/15 selection:text-[#0F4C5C]">
        {children}
      </body>
    </html>
  );
}
