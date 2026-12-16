import fs from "node:fs";
import path from "node:path";

export interface GalleryPhotoItem {
  src: string;
  title: string;
  subtitle: string;
}

export interface ClinicMedia {
  heroVideo: string | null;
  heroSlides: string[];
  doctorImage: string | null;
  clinicRoomImage: string | null;
  galleryPhotos: GalleryPhotoItem[];
}

const IMAGE_EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];

function publicImageUrl(filename: string): string | null {
  const fullPath = path.join(process.cwd(), "public", "images", filename);
  if (fs.existsSync(fullPath)) {
    return `/images/${encodeURIComponent(filename)}`;
  }
  return null;
}

function resolveByBaseName(baseNames: string[]): string | null {
  const imagesDir = path.join(process.cwd(), "public", "images");
  for (const base of baseNames) {
    for (const ext of IMAGE_EXTENSIONS) {
      const candidate = `${base}${ext}`;
      if (fs.existsSync(path.join(imagesDir, candidate))) {
        return `/images/${encodeURIComponent(candidate)}`;
      }
    }
  }
  return null;
}

export function getClinicMedia(): ClinicMedia {
  const heroVideo = publicImageUrl("hero-video.mp4");

  const candidateHeroSlides = [
    "12 Dangerous Mistakes Cat Owners Should Never Make.jpg",
    "download.jpg",
    "904238431422381386.jpg",
    "How to Style a Cat Cage for Comfort and Flair.jpg",
  ]
    .map(publicImageUrl)
    .filter((item): item is string => Boolean(item));

  const doctorImage = resolveByBaseName([
    "dr-meer-transparent",
    "dr-meer",
    "dr-bilal",
    "bilal",
  ]);
  const clinicRoomImage =
    publicImageUrl("904238431422381386.jpg") ||
    publicImageUrl("1111755858048141507.jpg");

  const galleryDefinitions: Array<{
    file: string;
    title: string;
    subtitle: string;
  }> = [
    {
      file: "12 Dangerous Mistakes Cat Owners Should Never Make.jpg",
      title: "Vaccinations & Kitten Care",
      subtitle: "Gentle cold-chain immunization",
    },
    {
      file: "#cat#hospital.jpg",
      title: "Ultrasound & Diagnostics",
      subtitle: "In-house feline imaging",
    },
    {
      file: "download.jpg",
      title: "IV Therapy & Consultations",
      subtitle: "Compassionate clinical care",
    },
    {
      file: "904238431422381386.jpg",
      title: "Feline Hospitalization Suites",
      subtitle: "Clean, calm cat recovery wards",
    },
    {
      file: "1111755858048141507.jpg",
      title: "Cardiac & Abdominal Scans",
      subtitle: "Modern diagnostic equipment",
    },
    {
      file: "889249888945397146.jpg",
      title: "Dog & Cat Recovery Ward",
      subtitle: "Monitored in-patient care",
    },
    {
      file: "_[photo credit_ Ynsmrzg].jpg",
      title: "Persian Cat Care",
      subtitle: "Coat & wellness checkups",
    },
    {
      file: "How to Style a Cat Cage for Comfort and Flair.jpg",
      title: "Stress-Free Visits",
      subtitle: "Quiet carrier arrival",
    },
  ];

  const galleryPhotos: GalleryPhotoItem[] = [];
  for (const item of galleryDefinitions) {
    const src = publicImageUrl(item.file);
    if (src) {
      galleryPhotos.push({
        src,
        title: item.title,
        subtitle: item.subtitle,
      });
    }
  }

  return {
    heroVideo,
    heroSlides: candidateHeroSlides,
    doctorImage,
    clinicRoomImage,
    galleryPhotos,
  };
}
