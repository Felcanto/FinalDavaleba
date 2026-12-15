import Image from "next/image";
import { Cpu } from "lucide-react";

const illustrations = [
  ["pixel", "pixel"],
  ["iphone 12 mini", "mini"],
  ["iphone 12 pro", "pro"],
  ["iphone 11", "purple"],
  ["galaxy z fold", "fold"],
  ["airpods", "earbuds"],
  ["macbook", "laptop"],
  ["apple watch", "watch"],
  ["beats studio", "headphones"],
  ["ipad", "tablet"],
];

export default function ProductImage({ name, eager = false, large = false }) {
  const model = name.toLowerCase();
  const illustration = illustrations.find(([pattern]) => model.includes(pattern))?.[1];

  if (!illustration) {
    return <Cpu size={large ? 96 : 60} strokeWidth={1.25} className="text-indigo-300" aria-hidden="true" />;
  }

  return (
    <Image
      src={`/products/${illustration}.webp`}
      alt=""
      width={480}
      height={480}
      loading={eager ? "eager" : "lazy"}
      unoptimized
      className={
        large
          ? "w-3/4 max-w-60 object-contain drop-shadow-xl md:max-w-96"
          : "size-44 object-contain drop-shadow-xl motion-safe:transition-transform motion-safe:group-hover:scale-105"
      }
    />
  );
}
