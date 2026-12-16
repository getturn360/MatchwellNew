// import HeroSection from "@/sections/HeroSection";
// import AboutSection from "@/sections/AboutSection";
// import HomeBelowFold from "@/sections/HomeBelowFold";

// export default function Home() {
//   return (
//     <main>
//       <HeroSection />
//       <AboutSection />
//       <HomeBelowFold />
//     </main>
//   );
// }

import type { Metadata } from "next";
import HeroSection from "@/sections/HeroSection";
import AboutSection from "@/sections/AboutSection";
import HomeBelowFold from "@/sections/HomeBelowFold";

export const metadata: Metadata = {
  title: {
    absolute: "Furniture Manufacturer Across South India | MATCHWELL",
  },
  description:
    "A trusted furniture manufacturer in South India, creating furniture for homes and offices with practical designs and lasting quality. Explore MATCHWELL.",
  openGraph: {
    title: "Thoughtful Furniture for Everyday Living | MATCHWELL",
    description:
      "Bring comfort and function to every space with MATCHWELL furniture, made for homes, workplaces and commercial interiors across South India.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Furniture Made for Modern Spaces | MATCHWELL",
    description:
      "Explore MATCHWELL furniture for comfortable homes, productive offices and welcoming commercial spaces.",
  },
};

export default function Home() {
  return (
    <main>
      <HeroSection />
      <AboutSection />
      <HomeBelowFold />
    </main>
  );
}