import type { Metadata } from "next";
import BrandChooser from "@/components/BrandChooser";

// export const metadata: Metadata = {
//   title: "Gallery",
//   description:
//     "Browse the furniture galleries from Matchwell and Matchora.",
// };


export const metadata: Metadata = {
  title: {
    absolute: "Furniture Gallery and Ideas in South India | MATCHWELL",
  },
  description:
    "Explore our furniture gallery for interior inspiration and furniture design ideas, featuring MATCHWELL everyday pieces and MATCHORA premium styles. Browse.",
  openGraph: {
    title: "See Our Furniture in Real Spaces",
    description:
      "Explore room settings, details and design combinations across MATCHWELL and MATCHORA collections to spark ideas for your next home or workplace project.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Furniture & Interior Inspiration | MATCHWELL",
    description:
      "Explore MATCHWELL and MATCHORA designs for fresh ideas across living, working and shared spaces.",
  },
};


export default function GalleryPage() {
  return <BrandChooser collection="gallery" />;
}
