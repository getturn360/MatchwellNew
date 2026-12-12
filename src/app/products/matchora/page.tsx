import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import AnimatedButton from "@/components/AnimatedButton";
import imageStyles from "@/components/MatchoraProductImage.module.css";
import { matchoraProducts } from "@/data/matchora-products";
import {
  isMatchoraCotsetImage,
  isMatchoraDressingTableImage,
  isMatchoraShoeRackImage,
  isMatchoraSofaImage,
  isMatchoraTvImage,
  isMatchoraWardrobeImage,
} from "@/lib/matchora-images";
import productStyles from "./MatchoraProducts.module.css";

export const metadata: Metadata = {
  title: "Matchora Products",
  description:
    "Explore the Matchora furniture collection: wardrobes, sofas, cots, and TV units.",
};

export default function MatchoraProductsPage() {
  return (
    <main className="relative px-5 pt-32 pb-24 text-white md:px-12">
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
        ( Product / Collection )
      </p>
      <h1 className="mt-4 max-w-4xl font-heading text-5xl tracking-[-0.05em] md:text-7xl">
        The Matchora collection.
      </h1>
      <p className="mt-6 max-w-xl text-sm leading-7 text-white/65">
        Explore considered pieces for every room, from thoughtful storage to
        the heart of your living space.
      </p>

      <div className="mt-16 grid gap-5">
        {matchoraProducts.map((product, index) => {
          const isSofaImage = isMatchoraSofaImage(product.image);
          const isWardrobeImage = isMatchoraWardrobeImage(product.image);
          const isCotsetImage = isMatchoraCotsetImage(product.image);
          const isDressingTableImage =
            isMatchoraDressingTableImage(product.image);
          const isShoeRackImage = isMatchoraShoeRackImage(product.image);
          const isTvImage = isMatchoraTvImage(product.image);
          const galleryCategory = isWardrobeImage
            ? "wardrobes"
            : isSofaImage
              ? "sofas"
              : isCotsetImage
                ? "cots"
                : isTvImage
                  ? "tv-units"
                  : isShoeRackImage
                    ? "shoe-racks"
                    : isDressingTableImage
                      ? "dressing-tables"
              : null;
          const productImage = (
            <Image
              src={product.image}
              alt={`${product.group} ${product.name}`}
              fill
              unoptimized={
                isDressingTableImage || isShoeRackImage || isTvImage
              }
              priority={index === 0}
              sizes="(min-width: 768px) 50vw, 100vw"
              className={
                isWardrobeImage
                  ? imageStyles.wardrobeImage
                  : isSofaImage
                    ? imageStyles.sofaImage
                    : isDressingTableImage ||
                        isShoeRackImage ||
                        isTvImage
                      ? productStyles.fullImage
                    : "object-cover"
              }
            />
          );

          return (
            <article
              key={product.image}
              className="grid h-[400px] grid-rows-[220px_180px] overflow-hidden border border-white/10 bg-charcoal md:h-[360px] md:grid-cols-2 md:grid-rows-1"
            >
              <div
                className={`relative h-full w-full ${
                  isSofaImage ? imageStyles.sofaImageStage : ""
                }`}
              >
                {galleryCategory ? (
                  <Link
                    href={`/gallery/matchora?category=${galleryCategory}`}
                    aria-label={`View ${product.name} in the Matchora gallery`}
                    className="absolute inset-0"
                  >
                    {productImage}
                  </Link>
                ) : (
                  productImage
                )}
              </div>
              <div className="flex h-full flex-col justify-center p-6 md:p-10">
                <h2 className="min-h-[44px] font-heading text-2xl tracking-[-0.04em] md:min-h-[60px] md:text-5xl">
                  {product.group} | {product.name}
                </h2>
                <p className="mt-3 min-h-[56px] max-w-md text-sm leading-7 text-white/65">
                  {product.copy}
                </p>
              </div>
            </article>
          );
        })}
      </div>

      <div className="mt-16 flex justify-center">
        <AnimatedButton href="/contact">Enquire about a piece</AnimatedButton>
      </div>
    </main>
  );
}
