import type { Metadata } from "next";
import ProductsShowcase from "@/components/ProductsShowcase";

// export const metadata: Metadata = {
//   title: "Products",
//   description:
//     "Explore furniture collections from Matchwell and Matchora.",
// };

// export default function ProductsPage() {
//   return <ProductsShowcase />;
// }


export const metadata: Metadata = {
  title: {
    absolute: "Premium Furniture Designs for Homes & Offices | MATCHWELL",
  },
  description:
    "Explore premium furniture designs from MATCHWELL and MATCHORA, with practical home and office furniture collections for modern spaces. View the range.",
  openGraph: {
    title: "Find Furniture to Suit Your Space | MATCHWELL",
    description:
      "Browse MATCHWELL everyday essentials and MATCHORA premium pieces, with considered styles and functional options for homes, offices and commercial interiors.",
    type: "website",
  },
  twitter: {
    card: "summary",
    title: "Explore Furniture Collections | MATCHWELL",
    description:
      "Discover practical MATCHWELL pieces and refined MATCHORA designs for homes, offices and contemporary interiors.",
  },
};

export default function ProductsPage() {
  return <ProductsShowcase />;
}