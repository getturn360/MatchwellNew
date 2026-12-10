import type { Metadata } from "next";
import ProductsShowcase from "@/components/ProductsShowcase";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore furniture collections from Matchwell and Matchora.",
};

export default function ProductsPage() {
  return <ProductsShowcase />;
}
