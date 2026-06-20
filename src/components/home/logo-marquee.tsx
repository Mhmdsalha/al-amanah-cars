import Image from "next/image";
import { type BrandAsset, getBrandAsset } from "@/lib/data/showroom-assets";

type LogoMarqueeProps = {
  brands: string[];
};

export function LogoMarquee({ brands }: LogoMarqueeProps) {
  const items = brands
    .map((brand) => ({
      asset: getBrandAsset(brand),
      brand,
    }))
    .filter((item): item is { asset: BrandAsset; brand: string } => Boolean(item.asset));

  const groupItems = [...items, ...items];
  const groups = [0, 1, 2];

  if (!items.length) {
    return null;
  }

  return (
    <section className="overflow-hidden border-y border-white/10 bg-[linear-gradient(180deg,_rgba(11,18,32,0.96)_0%,_rgba(16,26,46,0.95)_100%)]">
      <div className="mx-auto max-w-7xl px-4 py-6 md:px-8">
        <div
          className="relative overflow-hidden"
          dir="ltr"
          style={{
            WebkitMaskImage: "linear-gradient(to left, transparent, black 9%, black 91%, transparent)",
            maskImage: "linear-gradient(to left, transparent, black 9%, black 91%, transparent)",
          }}
        >
          <div className="flex w-max [animation:brand-marquee_32s_linear_infinite] hover:[animation-play-state:paused]">
            {groups.map((groupIndex) => (
              <div className="flex shrink-0 items-center" key={groupIndex}>
                {groupItems.map(({ asset, brand }, index) => (
                  <div
                    className="me-5 grid h-24 min-w-[10rem] place-items-center rounded-[1.55rem] border border-white/10 bg-white/[0.04] px-8 backdrop-blur"
                    key={`${groupIndex}-${brand}-${index}`}
                  >
                    <Image
                      alt={asset.name}
                      className="max-h-11 w-auto opacity-95"
                      height={asset.height * 1.2}
                      src={asset.logo}
                      unoptimized
                      width={asset.width * 1.2}
                    />
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
