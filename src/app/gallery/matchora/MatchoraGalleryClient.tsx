"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import imageStyles from "@/components/MatchoraProductImage.module.css";
import { useReducedMotion } from "@/hooks/useReducedMotion";
import {
  isMatchoraCotsetImage,
  isMatchoraDressingTableImage,
  isMatchoraShoeRackImage,
  isMatchoraSofaImage,
  isMatchoraTvImage,
} from "@/lib/matchora-images";
import galleryStyles from "./MatchoraGallery.module.css";

const categories = [
  "All",
  "Storing | Wardrobe",
  "Storing | Shoe Rack",
  "Lounging | Sofas",
  "Sleeping | Cots",
  "Living | TV Unit",
  "Living | Dressing Table",
] as const;

type GalleryCategory = (typeof categories)[number];
const categoryBySlug: Record<string, GalleryCategory> = {
  wardrobes: "Storing | Wardrobe",
  "shoe-racks": "Storing | Shoe Rack",
  sofas: "Lounging | Sofas",
  cots: "Sleeping | Cots",
  "tv-units": "Living | TV Unit",
  "dressing-tables": "Living | Dressing Table",
};

type GalleryItem = {
  id: string;
  title: string;
  category: Exclude<GalleryCategory, "All">;
  exteriorImages: string[];
  interiorImages?: string[];
};

const wardrobeCategory: Exclude<GalleryCategory, "All"> = "Storing | Wardrobe";
const sofaCategory: Exclude<GalleryCategory, "All"> = "Lounging | Sofas";
const galleryItems: GalleryItem[] = [
  ...Array.from({ length: 14 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    const filename = `/products/matchora/wardrobes/wardrobe-${number}`;

    return {
      id: `wardrobe-${number}`,
      title: `Wardrobe ${number}`,
      category: wardrobeCategory,
      exteriorImages: [`${filename}-exterior-01.png`],
      interiorImages:
        index < 12 || index === 13
          ? [`${filename}-interior-01.png`]
          : undefined,
    };
  }),
  ...Array.from({ length: 3 }, (_, index) => {
    const number = String(index + 1).padStart(2, "0");
    const filename = `/products/matchora/sofas/sofa-${number}`;

    return {
      id: `sofa-${number}`,
      title: `Sofa ${number}`,
      category: sofaCategory,
      exteriorImages: [`${filename}-exterior-01.png`],
      interiorImages:
        index < 2
          ? Array.from(
              { length: 3 },
              (_, interiorIndex) =>
                `${filename}-interior-${String(interiorIndex + 1).padStart(2, "0")}.png`,
            )
          : undefined,
    };
  }),
  {
    id: "cot-01",
    title: "A softer place to land",
    category: "Sleeping | Cots",
    exteriorImages: [
      "/products/matchora/cotsets/cotset-01-exterior-01.png",
    ],
    interiorImages: Array.from(
      { length: 6 },
      (_, interiorIndex) =>
        `/products/matchora/cotsets/cotset-01-interior-${String(interiorIndex + 1).padStart(2, "0")}.png`,
    ),
  },
  {
    id: "tv-unit-01",
    title: "The room comes together",
    category: "Living | TV Unit",
    exteriorImages: ["/gallery/tv-unit.jpg"],
  },
  {
    id: "tv-unit-02",
    title: "Designed around your home",
    category: "Living | TV Unit",
    exteriorImages: ["/products/product_8.jpeg"],
  },
  ...Array.from({ length: 3 }, (_, index) => {
    const filenameNumber = String(index + 1).padStart(2, "0");
    const displayNumber = String(index + 3).padStart(2, "0");

    return {
      id: `tv-unit-${displayNumber}`,
      title: `TV Unit ${displayNumber}`,
      category: "Living | TV Unit" as const,
      exteriorImages: [
        `/products/matchora/tv/tv unit-${filenameNumber}-exterior.png`,
      ],
    };
  }),
  {
    id: "shoe-rack-01",
    title: "Shoe Rack 01",
    category: "Storing | Shoe Rack",
    exteriorImages: [
      "/products/matchora/shoe rack/shoe rack-01-exterior-01.png",
    ],
  },
  {
    id: "dressing-table-01",
    title: "Dressing Table 01",
    category: "Living | Dressing Table",
    exteriorImages: [
      "/products/matchora/dressing table/dressing table-01-exterior-01.png",
    ],
  },
];

type MatchoraGalleryClientProps = {
  initialCategory?: string;
};

function GalleryImage({
  src,
  alt,
  sizes,
  className,
}: {
  src: string;
  alt: string;
  sizes: string;
  className: string;
}) {
  const [unavailable, setUnavailable] = useState(false);

  if (unavailable) {
    return (
      <div
        role="img"
        aria-label={`${alt} image unavailable`}
        className="absolute inset-0 flex items-center justify-center bg-white/[0.03] px-4 text-center text-sm text-white/50"
      >
        Image unavailable
      </div>
    );
  }
  return (
    <Image
      src={src}
      alt={alt}
      fill
      sizes={sizes}
      unoptimized
      className={className}
      onError={() => setUnavailable(true)}
    />
  );
}
function GalleryProductCard({
  item,
  onSelect,
}: {
  item: GalleryItem;
  onSelect: (id: string) => void;
}) {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [hovering, setHovering] = useState(false);
  const reducedMotion = useReducedMotion();
  const imageSequence = useMemo(
    () => [item.exteriorImages[0], ...(item.interiorImages ?? [])],
    [item],
  );

  useEffect(() => {
    if (!hovering || reducedMotion || imageSequence.length < 2) return;

    const interval = window.setInterval(() => {
      setCurrentImageIndex(
        (index) => (index + 1) % imageSequence.length,
      );
    }, 1250);

    return () => window.clearInterval(interval);
  }, [hovering, imageSequence.length, reducedMotion]);

  useEffect(() => {
    if (!hovering || reducedMotion) return;

    const preloadedImages = imageSequence.slice(1).map((src) => {
      const image = new window.Image();
      image.src = src;
      return image;
    });

    return () => {
      preloadedImages.forEach((image) => {
        image.onload = null;
        image.onerror = null;
      });
    };
  }, [hovering, imageSequence, reducedMotion]);

  const image = imageSequence[currentImageIndex];
  const isWardrobe = item.category === wardrobeCategory;
  const isSofaImage = isMatchoraSofaImage(image);
  const isCotsetImage = isMatchoraCotsetImage(image);
  const isDressingTableImage = isMatchoraDressingTableImage(image);
  const isShoeRackImage = isMatchoraShoeRackImage(image);
  const isTvImage = isMatchoraTvImage(image);
  const isCotsetExteriorImage =
    isCotsetImage && image.includes("-exterior-");

  const handleMouseEnter = () => {
    setCurrentImageIndex(0);
    setHovering(true);
  };

  const handleMouseLeave = () => {
    setHovering(false);
    setCurrentImageIndex(0);
  };

  return (
    <button
      type="button"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onClick={() => onSelect(item.id)}
      aria-label={`View ${item.title}`}
      className="group flex h-full flex-col overflow-hidden border border-white/10 bg-charcoal text-left"
    >
      <div
        className={`relative ${galleryStyles.galleryImageStage} ${
          isSofaImage ? imageStyles.sofaImageStage : ""
        }`}
      >
        <GalleryImage
          key={image}
          src={image}
          alt={item.title}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className={`${imageStyles.viewTransition} ${
            isWardrobe
              ? galleryStyles.galleryImage
              : isSofaImage
                ? `${galleryStyles.galleryImage} transition-transform duration-500 group-hover:scale-[1.03]`
                : isCotsetExteriorImage
                  ? `${galleryStyles.cotsetImage} ${galleryStyles.cotsetExteriorImage}`
                  : isCotsetImage
                    ? `${galleryStyles.cotsetImage} ${galleryStyles.cotsetInteriorImage}`
                  : isDressingTableImage ||
                      isShoeRackImage ||
                      isTvImage
                    ? galleryStyles.galleryImage
                : galleryStyles.galleryImage
          }`}
        />
      </div>
      <div className="flex flex-1 flex-col p-5 text-left">
        <p className="text-[10px] tracking-[0.2em] text-copper uppercase">
          {item.category}
        </p>
        <h2 className="mt-2 min-h-[64px] font-heading text-2xl">
          {item.title}
        </h2>
      </div>
    </button>
  );
}

export default function MatchoraGalleryClient({
  initialCategory,
}: MatchoraGalleryClientProps) {
  const [filter, setFilter] = useState<GalleryCategory>(
    () => categoryBySlug[initialCategory ?? ""] ?? "All",
  );
  const [selectedProductId, setSelectedProductId] = useState<string | null>(
    null,
  );

  useEffect(() => {
    setFilter(categoryBySlug[initialCategory ?? ""] ?? "All");
  }, [initialCategory]);

  const items = useMemo(
    () =>
      filter === "All"
        ? galleryItems
        : galleryItems.filter((item) => item.category === filter),
    [filter],
  );
  const selectedProduct =
    galleryItems.find((item) => item.id === selectedProductId) ?? null;
  const selectedProductImages = selectedProduct
    ? [
        ...selectedProduct.exteriorImages.map((src, index) => ({
          src,
          view: "Exterior" as const,
          index,
        })),
        ...(selectedProduct.interiorImages?.length
          ? selectedProduct.interiorImages.map((src, index) => ({
              src,
              view: "Interior" as const,
              index,
            }))
          : [{ src: null, view: "Interior" as const, index: 0 }]),
      ]
    : [];

  return (
    <main className="relative px-5 pt-32 pb-28 text-white md:px-12">
      {/* <div className="relative mb-8 h-24 w-52 bg-[#f5f0e7]">
        <Image
          src="/brand/matchora-logo.png"
          alt="Matchora by Matchwell Furnitures"
          fill
          priority
          sizes="208px"
          className="object-contain p-2"
        />
      </div> */}
      <p className="text-[11px] tracking-[0.28em] text-copper uppercase">
        ( Matchora / Gallery )
      </p>
      <h1 className="mt-4 max-w-4xl font-heading text-5xl tracking-[-0.05em] md:text-7xl">
        A collection for living.
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-7 text-white/65">
        Explore Matchora through four everyday rituals: storing, lounging,
        sleeping, and living.
      </p>

      {selectedProduct ? (
        <section className="mt-10">
          <button
            type="button"
            onClick={() => setSelectedProductId(null)}
            className="mb-8 text-sm text-white/65 transition hover:text-white"
          >
            Back to Gallery
          </button>

          <p className="text-[10px] tracking-[0.2em] text-copper uppercase">
            {selectedProduct.category}
          </p>
          <h2 className="mt-2 font-heading text-4xl tracking-[-0.04em] md:text-6xl">
            {selectedProduct.title}
          </h2>

          <div className="mt-8 grid gap-5 md:grid-cols-2">
            {selectedProductImages.map(({ src, view, index }) => {
              const isWardrobe = selectedProduct.category === wardrobeCategory;
              const isSofaImage = src ? isMatchoraSofaImage(src) : false;
              const isCotsetImage = src
                ? isMatchoraCotsetImage(src)
                : false;

              return (
                <article
                  key={`${view}-${src ?? "unavailable"}-${index}`}
                  className="overflow-hidden border border-white/10 bg-charcoal"
                >
                  <p className="px-5 pt-4 text-[10px] tracking-[0.2em] text-copper uppercase">
                    {view}
                  </p>
                  <div
                    className={`${imageStyles.viewTransition} relative mt-3 ${
                      isSofaImage ? "aspect-[2.4/1]" : "aspect-[4/3]"
                    } ${isSofaImage ? imageStyles.sofaImageStage : ""}`}
                  >
                    {src ? (
                      <GalleryImage
                        src={src}
                        alt={`${selectedProduct.title} ${view.toLowerCase()} ${index + 1}`}
                        sizes="(min-width: 768px) 50vw, 100vw"
                        className={
                          isWardrobe
                            ? imageStyles.wardrobeImage
                            : isSofaImage
                              ? imageStyles.sofaImage
                              : isCotsetImage
                                ? "object-contain"
                              : "object-cover"
                        }
                      />
                    ) : (
                      <div
                        role="status"
                        className="absolute inset-0 flex items-center justify-center px-6 text-center text-sm text-white/55"
                      >
                        The interior image for this product has not been added yet.
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      ) : (
        <>
          <div className="mt-12 flex flex-wrap gap-2">
            {categories.map((category) => {
              const selected = filter === category;
              return (
                <button
                  key={category}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => {
                    setFilter(category);
                    setSelectedProductId(null);
                  }}
                  className={`border px-4 py-2 text-[11px] tracking-[0.14em] uppercase transition ${
                    selected
                      ? "border-copper bg-copper text-black"
                      : "border-white/15 text-white/60 hover:border-white/40 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {items.map((item) => (
              <GalleryProductCard
                key={item.id}
                item={item}
                onSelect={(id) => setSelectedProductId(id)}
              />
            ))}
          </div>
        </>
      )}
    </main>
  );
}