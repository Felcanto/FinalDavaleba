import ProductImage from "./ProductImage";
import { formatPrice, normalizeSpecs } from "../lib/api";

export default function ProductOverview({ product }) {
  const { specs, price } = normalizeSpecs(product.data);

  return (
    <article aria-labelledby="product-title" className="panel grid grid-cols-1 overflow-hidden md:grid-cols-2">
      <div className="product-visual min-h-56 py-5 md:border-r md:border-b-0 md:py-8">
        <ProductImage name={product.name} large eager />
      </div>
      <div className="self-center p-6 wrap-anywhere md:p-8 lg:p-12">
        <header>
          <p className="eyebrow">Product #{product.id}</p>
          <h1
            id="product-title"
            className="mt-5 text-3xl leading-tight font-bold tracking-[-0.04em] text-balance sm:text-4xl lg:text-5xl"
          >
            {product.name}
          </h1>
          {price != null && (
            <p className="mt-4 text-2xl font-semibold text-cyan-300">
              <span className="sr-only">Price </span>
              {formatPrice(price)}
            </p>
          )}
        </header>
        <section aria-labelledby="specs-title" className="mt-8">
          <h2 id="specs-title" className="text-xl font-semibold tracking-tight">Specifications</h2>
          {specs.length > 0 ? (
            <dl className="mt-4 divide-y divide-line border-t border-line">
              {specs.map(({ label, value }) => (
                <div key={label} className="flex flex-wrap justify-between gap-x-4 gap-y-1 py-3 last:pb-0">
                  <dt className="text-muted">{label}</dt>
                  <dd className="font-medium text-slate-200">{value}</dd>
                </div>
              ))}
            </dl>
          ) : (
            <p className="mt-3 leading-relaxed text-muted">
              Specifications are not available for this device yet.
            </p>
          )}
        </section>
      </div>
    </article>
  );
}
