import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Cpu } from "lucide-react";
import { normalizeSpecs } from "../lib/api";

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

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function ProductCard({ item, eager = false }) {
  const { specs, price } = normalizeSpecs(item.data);
  const name = item.name.toLowerCase();
  const illustration = illustrations.find(([model]) => name.includes(model))?.[1];

  return (
    <article className="min-w-0">
      <Link
        href={`/products/${encodeURIComponent(item.id)}`}
        prefetch={false}
        className="panel group block h-full overflow-hidden transition-colors hover:border-indigo-400/60"
      >
        <div className="product-visual">
          {illustration ? (
            <Image
              src={`/products/${illustration}.webp`}
              alt=""
              width={480}
              height={480}
              loading={eager ? "eager" : "lazy"}
              unoptimized
              className="size-44 object-contain drop-shadow-xl motion-safe:transition-transform motion-safe:group-hover:scale-105"
            />
          ) : (
            <Cpu size={60} strokeWidth={1.25} className="text-indigo-300" aria-hidden="true" />
          )}
          <ArrowUpRight className="absolute top-4 right-4 text-slate-400 group-hover:text-cyan-300" size={18} aria-hidden="true" />
        </div>
        <div className="p-5 wrap-anywhere">
          <h3 className="text-lg leading-snug font-semibold tracking-tight">{item.name}</h3>
          {specs.length > 0 || price != null ? (
            <dl className="mt-4 space-y-2 text-sm">
              {specs.map(({ label, value }) => (
                <div className="flex flex-wrap justify-between gap-x-2 gap-y-1" key={label}>
                  <dt className="text-muted">{label}</dt>
                  <dd className="text-slate-200">{value}</dd>
                </div>
              ))}
              {price != null && (
                <div className="flex justify-between gap-3">
                  <dt className="text-muted">Price</dt>
                  <dd className="text-right font-semibold text-cyan-300">
                    {typeof price === "number" ? currency.format(price) : price}
                  </dd>
                </div>
              )}
            </dl>
          ) : (
            <span className="mt-4 inline-block rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1 text-xs font-medium text-indigo-200">
              Specs pending
            </span>
          )}
        </div>
      </Link>
    </article>
  );
}
