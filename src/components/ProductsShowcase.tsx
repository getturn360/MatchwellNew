"use client";

import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef, useState, type PointerEvent } from "react";
import { products as matchwellProducts } from "@/lib/site";
import { matchoraProducts } from "@/data/matchora-products";
import {
  isMatchoraDressingTableImage,
  isMatchoraShoeRackImage,
  isMatchoraSofaImage,
  isMatchoraStyledImage,
  isMatchoraTvImage,
  isMatchoraWardrobeImage,
} from "@/lib/matchora-images";
import imageStyles from "./MatchoraProductImage.module.css";
import styles from "./ProductsShowcase.module.css";

type Collection = "matchwell" | "matchora";

const collections: Array<{
  id: Collection;
  name: string;
  category: string;
  image: string;
}> = [
  {
    id: "matchwell",
    name: "Matchwell",
    category: "Base Collection",
    image: "/gallery/matchwell-cane-wardrobe.webp",
  },
  {
    id: "matchora",
    name: "Matchora",
    category: "Premium Collection",
    image: "/gallery/living.jpg",
  },
];

export default function ProductsShowcase() {
  const [selected, setSelected] = useState<Collection | null>(null);
  const reduceMotion = useReducedMotion();
  const touchInteraction = useRef(false);

  function moveImage(event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "touch") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - bounds.left) / bounds.width - 0.5) * 12;
    const y = ((event.clientY - bounds.top) / bounds.height - 0.5) * 12;
    event.currentTarget.style.setProperty("--pointer-x", `${x}px`);
    event.currentTarget.style.setProperty("--pointer-y", `${y}px`);
  }

  function resetImage(event: PointerEvent<HTMLButtonElement>) {
    event.currentTarget.style.setProperty("--pointer-x", "0px");
    event.currentTarget.style.setProperty("--pointer-y", "0px");
  }

  function selectOnPointerEnter(
    event: PointerEvent<HTMLButtonElement>,
    collection: Collection,
  ) {
    if (event.pointerType === "touch") return;
    touchInteraction.current = false;
    setSelected(collection);
  }

  function selectOnTouch(collection: Collection) {
    touchInteraction.current = true;
    setSelected(collection);
  }

  return (
    <>
      <main
        className="hidden text-white md:block"
        onMouseLeave={() => {
          if (!touchInteraction.current) setSelected(null);
        }}
      >
      <section
        aria-label="Choose a furniture collection"
        className={`${styles.panels} relative grid min-h-[100svh] overflow-hidden md:h-[100svh] md:min-h-0 ${
          selected === "matchwell"
            ? "md:grid-cols-[68fr_32fr]"
            : selected === "matchora"
              ? "md:grid-cols-[32fr_68fr]"
              : "md:grid-cols-2"
        }`}
      >
        {collections.map((collection, index) => {
          const isSelected = selected === collection.id;
          return (
            <button
              key={collection.id}
              type="button"
              aria-pressed={isSelected}
              onPointerEnter={(event) =>
                selectOnPointerEnter(event, collection.id)
              }
              onTouchEnd={() => selectOnTouch(collection.id)}
              onPointerMove={moveImage}
              onPointerLeave={resetImage}
              className={`${styles.panel} group relative isolate flex min-h-[50svh] items-end overflow-hidden text-left md:min-h-0 ${
                index === 0
                  ? "border-b border-white/30 md:border-b-0"
                  : ""
              }`}
            >
              <Image
                src={collection.image}
                alt=""
                fill
                loading="eager"
                sizes="(min-width: 768px) 50vw, 100vw"
                className={`${styles.image} object-cover`}
              />
              <span className={`${styles.shade} absolute inset-0`} />
              <span className="relative z-10 w-full px-7 pb-9 pt-20 sm:px-10 sm:pb-12 md:px-12 md:pb-14">
                <span className="flex items-center justify-between gap-5">
                  <span className="text-[10px] tracking-[0.24em] text-white/75 uppercase">
                    {collection.category}
                  </span>
                </span>
                <span className="mt-4 block font-heading text-4xl tracking-[-0.05em] sm:text-5xl md:text-6xl lg:text-7xl">
                  {collection.name}
                </span>
                <span
                  className={`${styles.collectionReveal} mt-4 flex items-center gap-2 text-[10px] tracking-[0.18em] text-white/85 uppercase ${
                    isSelected ? styles.collectionRevealActive : ""
                  }`}
                >
                  <span className="size-1.5 rounded-full bg-copper" />
                  {collection.name} collection
                </span>
              </span>
            </button>
          );
        })}
        <div
          aria-hidden="true"
          className={styles.divider}
          style={{
            left:
              selected === "matchwell"
                ? "68%"
                : selected === "matchora"
                  ? "32%"
                  : "50%",
          }}
        >
          <span className={styles.dividerLine} />
          <span className={styles.dividerControl}>
            <ArrowLeft size={15} strokeWidth={1.5} />
            <ArrowRight size={15} strokeWidth={1.5} />
          </span>
        </div>
      </section>

      <AnimatePresence mode="wait" initial={false}>
        {selected && (
          <motion.section
            key={selected}
            aria-live="polite"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -12 }}
            transition={{ duration: reduceMotion ? 0.15 : 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="mx-auto max-w-[1440px] px-5 py-16 sm:px-8 sm:py-20 md:px-12 md:py-24"
          >
            <div className="mb-10 flex flex-col justify-between gap-5 border-b border-white/10 pb-7 sm:flex-row sm:items-end md:mb-14">
              <div>
                <p className="text-[10px] tracking-[0.24em] text-copper uppercase">
                  {selected} / Collection
                </p>
                <h2 className="mt-3 font-heading text-3xl tracking-[-0.04em] sm:text-4xl md:text-5xl">
                  {selected === "matchwell"
                    ? "Rooms, revealed."
                    : "The Matchora collection."}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-6 text-white/55">
                {selected === "matchwell"
                  ? "Wooden pieces for home and office — built in Kollam, finished for Kerala rooms, and made to last."
                  : "Explore considered pieces for every room, from thoughtful storage to the heart of your living space."}
              </p>
            </div>

            <div className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {selected === "matchwell"
                ? matchwellProducts.map((product, index) => (
                    <motion.article
                      key={product.title}
                      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0.15 : 0.45,
                        delay: reduceMotion ? 0 : index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group"
                    >
                      <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                        <Image
                          src={product.image}
                          alt={product.title}
                          fill
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                        />
                      </div>
                      <p className="mt-5 text-[10px] tracking-[0.2em] text-copper uppercase">
                        {String(index + 1).padStart(2, "0")} / Matchwell
                      </p>
                      <h3 className="mt-2 font-heading text-2xl tracking-[-0.03em]">
                        {product.title}
                      </h3>
                      <p className="mt-2 max-w-md text-sm leading-6 text-white/55">
                        {product.copy}
                      </p>
                    </motion.article>
                  ))
                : matchoraProducts.map((product, index) => (
                    <motion.article
                  key={product.image}
                      initial={{ opacity: 0, y: reduceMotion ? 0 : 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{
                        duration: reduceMotion ? 0.15 : 0.45,
                        delay: reduceMotion ? 0 : index * 0.07,
                        ease: [0.22, 1, 0.36, 1],
                      }}
                      className="group flex h-[400px] flex-col"
                    >
                      {(() => {
                        const isFullImage =
                          isMatchoraDressingTableImage(product.image) ||
                          isMatchoraShoeRackImage(product.image) ||
                          isMatchoraTvImage(product.image);

                        return (
                      <div
                        className={`relative h-[220px] shrink-0 overflow-hidden bg-charcoal ${
                          isMatchoraStyledImage(product.image)
                            ? imageStyles.sofaImageStage
                            : ""
                        }`}
                      >
                        <Image
                          src={product.image}
                          alt={`${product.group} ${product.name}`}
                          fill
                          unoptimized={isFullImage}
                          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                          className={
                            isFullImage
                              ? styles.matchoraFullImage
                              : `transition-transform duration-700 ease-out group-hover:scale-[1.035] ${
                                  isMatchoraWardrobeImage(product.image)
                                    ? imageStyles.wardrobeImage
                                    : isMatchoraSofaImage(product.image)
                                      ? imageStyles.sofaImage
                                      : "object-cover"
                                }`
                          }
                        />
                      </div>
                        );
                      })()}
                      <p className="mt-5 min-h-[15px] text-[10px] tracking-[0.2em] text-copper uppercase">
                        {String(index + 1).padStart(2, "0")} / {product.group}
                      </p>
                      <h3 className="mt-2 min-h-[36px] font-heading text-2xl tracking-[-0.03em]">
                        {product.name}
                      </h3>
                      <p className="mt-2 line-clamp-2 min-h-[48px] max-w-md text-sm leading-6 text-white/55">
                        {product.copy}
                      </p>
                    </motion.article>
                  ))}
            </div>

            <div className="mt-14 flex justify-center border-t border-white/10 pt-10">
              <Link
                href="/contact"
                className="inline-flex items-center gap-4 border border-white/25 px-6 py-3 text-[10px] tracking-[0.18em] uppercase transition-colors hover:border-copper hover:text-copper"
              >
                Enquire about a piece
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
      </main>
      <MobileCollectionShowcase />
    </>
  );
}

function MobileCollectionShowcase() {
  const [selected, setSelected] = useState<Collection | null>(null);
  const reduceMotion = useReducedMotion();

  return (
    <div className={styles.mobileShowcase}>
      <section
        aria-label="Choose a furniture collection"
        className="relative grid h-[100svh] min-h-[520px] grid-cols-2 overflow-hidden"
      >
        {collections.map((collection, index) => (
          <button
            key={collection.id}
            type="button"
            aria-pressed={selected === collection.id}
            onClick={() => setSelected(collection.id)}
            className={`group relative isolate flex min-w-0 items-end overflow-hidden text-left ${
              index === 0 ? "border-r border-white/40" : ""
            }`}
          >
            <Image
              src={collection.image}
              alt=""
              fill
              loading="eager"
              sizes="50vw"
              className={`${styles.image} object-cover`}
            />
            <span className={`${styles.shade} absolute inset-0`} />
            <span className="relative z-10 w-full px-3 pb-8 pt-16 sm:px-5 sm:pb-10">
              <span className="block text-[8px] tracking-[0.15em] text-white/75 uppercase sm:text-[10px] sm:tracking-[0.2em]">
                {collection.category}
              </span>
              <span className="mt-3 block font-heading text-[clamp(1.25rem,6vw,2.25rem)] leading-none tracking-[-0.05em]">
                {collection.name}
              </span>
              <span className="mt-4 block text-[8px] tracking-[0.12em] text-white/80 uppercase sm:text-[10px] sm:tracking-[0.18em]">
                {selected === collection.id
                  ? "Collection selected"
                  : "Tap to explore"}
              </span>
            </span>
          </button>
        ))}
      </section>

      <AnimatePresence mode="wait" initial={false}>
        {selected ? (
          <motion.section
            key={selected}
            aria-live="polite"
            initial={reduceMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
            transition={{
              duration: reduceMotion ? 0.15 : 0.45,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8"
          >
            {(() => {
              const isMatchwell = selected === "matchwell";
              const title = isMatchwell
                ? "Rooms, revealed."
                : "The Matchora collection.";
              const description = isMatchwell
                ? "Wooden pieces for home and office — built in Kollam, finished for Kerala rooms, and made to last."
                : "Explore considered pieces for every room, from thoughtful storage to the heart of your living space.";

              return (
                <>
                  <div className="mb-8">
                    <p className="text-[10px] tracking-[0.24em] text-copper uppercase">
                      {isMatchwell ? "Base Collection" : "Premium Collection"}
                    </p>
                    <h2 className="mt-3 font-heading text-3xl tracking-[-0.04em]">
                      {title}
                    </h2>
                    <p className="mt-3 max-w-xl text-sm leading-6 text-white/55">
                      {description}
                    </p>
                  </div>

                  <div className="grid gap-9 sm:grid-cols-2">
                    {isMatchwell
                      ? matchwellProducts.map((product, index) => (
                          <motion.article
                            key={product.title}
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: reduceMotion ? 0.15 : 0.4,
                              delay: reduceMotion ? 0 : index * 0.06,
                            }}
                            className="group"
                          >
                            <div className="relative aspect-[4/3] overflow-hidden bg-charcoal">
                              <Image
                                src={product.image}
                                alt={product.title}
                                fill
                                sizes="(min-width: 640px) 50vw, 100vw"
                                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.035]"
                              />
                            </div>
                            <p className="mt-4 text-[10px] tracking-[0.2em] text-copper uppercase">
                              {String(index + 1).padStart(2, "0")} / Matchwell
                            </p>
                            <h3 className="mt-2 font-heading text-2xl tracking-[-0.03em]">
                              {product.title}
                            </h3>
                            <p className="mt-2 text-sm leading-6 text-white/55">
                              {product.copy}
                            </p>
                          </motion.article>
                        ))
                      : matchoraProducts.map((product, index) => (
                          <motion.article
                            key={product.image}
                            initial={{ opacity: 0, y: reduceMotion ? 0 : 16 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{
                              duration: reduceMotion ? 0.15 : 0.4,
                              delay: reduceMotion ? 0 : index * 0.06,
                            }}
                            className="group flex h-[400px] flex-col"
                          >
                            {(() => {
                              const isFullImage =
                                isMatchoraDressingTableImage(product.image) ||
                                isMatchoraShoeRackImage(product.image) ||
                                isMatchoraTvImage(product.image);

                              return (
                            <div
                              className={`relative h-[220px] shrink-0 overflow-hidden bg-charcoal ${
                                isMatchoraStyledImage(product.image)
                                  ? imageStyles.sofaImageStage
                                  : ""
                              }`}
                            >
                              <Image
                                src={product.image}
                                alt={`${product.group} ${product.name}`}
                                fill
                                unoptimized={isFullImage}
                                sizes="(min-width: 640px) 50vw, 100vw"
                                className={
                                  isFullImage
                                    ? styles.matchoraFullImage
                                    : `transition-transform duration-700 ease-out group-hover:scale-[1.035] ${
                                        isMatchoraWardrobeImage(product.image)
                                          ? imageStyles.wardrobeImage
                                          : isMatchoraSofaImage(product.image)
                                            ? imageStyles.sofaImage
                                            : "object-cover"
                                      }`
                                }
                              />
                            </div>
                              );
                            })()}
                            <p className="mt-4 min-h-[15px] text-[10px] tracking-[0.2em] text-copper uppercase">
                              {String(index + 1).padStart(2, "0")} / {product.group}
                            </p>
                            <h3 className="mt-2 min-h-[36px] font-heading text-2xl tracking-[-0.03em]">
                              {product.name}
                            </h3>
                            <p className="mt-2 line-clamp-2 min-h-[48px] text-sm leading-6 text-white/55">
                              {product.copy}
                            </p>
                          </motion.article>
                        ))}
                  </div>

                  <div className="mt-10 border-t border-white/10 pt-8">
                    <Link
                      href="/contact"
                      className="inline-flex items-center gap-4 border border-white/25 px-6 py-3 text-[10px] tracking-[0.18em] uppercase transition-colors hover:border-copper hover:text-copper"
                    >
                      Enquire about a piece
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </>
              );
            })()}
          </motion.section>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
