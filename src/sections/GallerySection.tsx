"use client";

import { motion } from "framer-motion";
import AnimatedButton from "@/components/AnimatedButton";
import GalleryGrid from "@/components/GalleryGrid";
import { featuredGallery } from "@/lib/gallery";
import styles from "./GallerySection.module.css";

const homeGalleryImages = [
  "/products/matchora/wardrobes/wardrobe-14-exterior-01.png",
  "/products/matchora/shoe rack/shoe rack-01-exterior-01.png",
  "/home/office.avif",
  "/products/matchora/cotsets/cotset-01-exterior-01.png",
  "/products/matchora/sofas/sofa-03-exterior-01.png",
  "/products/matchora/dressing table/dressing table-01-exterior-01.png",
];

const homeGalleryTitles = [
  "Walk-in wardrobe",
  "Shoe Rack",
  "Office Table",
  "Walnut platform bed",
  "Sofa",
  "Dressing table",
];

const homeGallery = featuredGallery.map((item, index) => ({
  ...item,
  title: homeGalleryTitles[index],
  image: homeGalleryImages[index],
}));

export default function GallerySection() {
  return (
    <section id="gallery" className="relative px-5 py-28 text-white md:px-12">
      <div className="flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
        <div>
          <motion.h2
            initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
            whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
            viewport={{ once: true, amount: 0.6 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 max-w-3xl font-heading text-4xl tracking-[-0.04em] md:text-6xl"
          >
            Work that left the workshop.
          </motion.h2>
        </div>
        <AnimatedButton href="/gallery">View more</AnimatedButton>
      </div>
      <div className={`${styles.root} mt-14`}>
        <GalleryGrid
          items={homeGallery}
          mosaic
          showCategoryDetails={false}
        />
      </div>
    </section>
  );
}
