import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

type Collection = "products" | "gallery";

const brands = [
  {
    name: "Matchwell",
    logo: "/brand/matchwell-color.png",
    description: "Explore Matchwell Furniture",
    background: "bg-[#f5f0e7]",
  },
  {
    name: "Matchora",
    logo: "/brand/matchora-logo.png",
    description: "Discover the Matchora collection",
    background: "bg-[#eee9df]",
  },
];

export default function BrandChooser({ collection }: { collection: Collection }) {
  const isProducts = collection === "products";

  return (
    <main className="relative px-5 pt-32 pb-24 text-white md:px-12">
      <div className="mx-auto max-w-7xl">
        <p className="text-[11px] tracking-[0.28em] text-copper uppercase">
          ( {isProducts ? "Our collections" : "Explore our work"} )
        </p>
        <h1 className="mt-4 max-w-4xl font-heading text-5xl tracking-[-0.05em] md:text-7xl">
          {isProducts ? "Choose your collection." : "Choose a gallery."}
        </h1>
        <p className="mt-6 max-w-xl text-sm leading-7 text-white/65">
          {isProducts
            ? "Explore the distinct furniture collections from Matchwell and Matchora."
            : "Browse the craftsmanship and collections of Matchwell and Matchora."}
        </p>

        <div
          className={`mx-auto mt-14 ${
            isProducts
              ? "grid max-w-5xl gap-5"
              : "grid grid-cols-2 overflow-hidden rounded-3xl border border-white/30 bg-[#171311]"
          }`}
        >
          {brands.map((brand, index) => (
            <Link
              key={brand.name}
              href={`/${collection}/${brand.name.toLowerCase()}`}
              className={`group transition-colors ${
                isProducts
                  ? "grid overflow-hidden rounded-2xl border border-white bg-charcoal shadow-lg shadow-black/20 hover:border-copper/60 md:grid-cols-[42%_1fr]"
                  : `relative isolate flex min-h-[400px] min-w-0 flex-col items-center justify-center gap-7 px-3 py-8 text-center transition-colors hover:bg-white/[0.04] sm:min-h-[460px] sm:px-6 md:min-h-[min(62svh,720px)] md:gap-10 ${
                      index === 0 ? "border-r border-white/30" : ""
                    }`
              }`}
            >
              <div
                className={`relative ${
                  isProducts
                    ? `min-h-[190px] overflow-hidden md:min-h-[260px] ${brand.background}`
                    : "size-24 shrink-0 rounded-full border-4 border-[#f4f1ea] bg-[#f4f1ea] shadow-xl sm:size-32 md:size-48"
                }`}
              >
                <Image
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  fill
                  loading="eager"
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className={`object-contain transition-transform duration-500 group-hover:scale-[1.03] ${
                    isProducts ? "p-8 md:p-10" : "rounded-full p-2"
                  }`}
                />
              </div>
              <div
                className={`flex w-full items-center justify-between gap-5 ${
                  isProducts
                    ? "border-t border-dashed border-white/15 p-6 md:border-t-0 md:border-l md:p-8"
                    : "flex-col items-center text-center"
                }`}
              >
                <div>
                  <p className="text-[10px] tracking-[0.24em] text-copper uppercase">
                    {isProducts ? "Furniture collection" : "Brand gallery"}
                  </p>
                  <h2
                    className={`mt-2 font-heading tracking-[-0.04em] ${
                      isProducts
                        ? "text-3xl md:text-4xl"
                        : "text-[clamp(1rem,5vw,2.5rem)] md:text-4xl"
                    }`}
                  >
                    {brand.name}
                  </h2>
                  <p className="mt-2 text-sm text-white/55">
                    {isProducts
                      ? brand.description
                      : `Explore the ${brand.name} gallery`}
                  </p>
                </div>
                {/* <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-copper/50 text-copper transition group-hover:bg-copper group-hover:text-black">
                  <ArrowUpRight size={20} aria-hidden="true" />
                </span> */}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
