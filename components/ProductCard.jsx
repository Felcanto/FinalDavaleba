import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { formatPrice, normalizeSpecs } from "../lib/api";
import ProductImage from "./ProductImage";

export default function ProductCard({ item, eager = false, custom = false }) {
  const { specs, price } = normalizeSpecs(item.data);

  return (
    <article className="min-w-0">
      <Link
        href={`/products/${encodeURIComponent(item.id)}`}
        prefetch={false}
        className="panel group block h-full overflow-hidden transition-colors hover:border-indigo-400/60"
      >
        <div className="product-visual">
          <ProductImage name={item.name} eager={eager} />
          {custom && (
            <span className="absolute top-3 left-3 rounded-full border border-cyan-300/25 bg-vault/85 px-3 py-1 text-xs font-medium text-cyan-200">
              Custom
            </span>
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
                    {formatPrice(price)}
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
