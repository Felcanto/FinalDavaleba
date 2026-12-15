import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CircleAlert, SlidersHorizontal } from "lucide-react";
import ProductCard from "../../../components/ProductCard";
import ProductImage from "../../../components/ProductImage";
import StatusPanel from "../../../components/StatusPanel";
import { formatPrice, getProductById, getProducts, normalizeSpecs } from "../../../lib/api";

export const metadata = { title: "Product details" };

async function RelatedProducts({ product }) {
  const { products, error } = await getProducts();
  const [brand, model] = product.name.toLowerCase().split(/\s+/);

  function relevance(item) {
    const [itemBrand, itemModel] = item.name.toLowerCase().split(/\s+/);
    if (itemBrand !== brand) return 0;
    return itemModel === model ? 2 : 1;
  }

  const related = products
    .filter((item) => String(item.id) !== String(product.id))
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 3);

  if (error || !related.length) {
    return <p className="panel p-6 text-muted">{error || "No related products are available yet."}</p>;
  }

  return (
    <div className="grid gap-5 md:grid-cols-3">
      {related.map((item) => (
        <ProductCard key={item.id} item={item} />
      ))}
    </div>
  );
}

export default async function ProductDetails({ params }) {
  const { id } = await params;
  const { product, notFound: isMissing, error } = await getProductById(id);

  if (isMissing) notFound();

  if (error) {
    return (
      <StatusPanel icon={CircleAlert} title="Product unavailable" message={error}>
        <Link href="/products" className="button button-primary">
          <ArrowLeft size={18} aria-hidden="true" />
          Back to Catalog
        </Link>
      </StatusPanel>
    );
  }

  const { specs, price } = normalizeSpecs(product.data);

  return (
    <div className="shell py-10 md:py-14">
      <nav aria-label="Product" className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Link href="/products" className="inline-flex items-center gap-2 py-3 text-sm font-medium text-indigo-300 hover:text-cyan-300">
          <ArrowLeft size={16} aria-hidden="true" />
          Back to Catalog
        </Link>
        <Link href="/manage" className="button button-secondary">
          <SlidersHorizontal size={18} aria-hidden="true" />
          Manage
        </Link>
      </nav>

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

      <section aria-labelledby="related-title" className="mt-12 md:mt-16">
        <h2 id="related-title" className="mb-6 text-3xl font-bold tracking-tight md:text-4xl">
          Related <span className="gradient-text">products</span>
        </h2>
        <Suspense fallback={<p role="status" className="text-muted">Loading related products…</p>}>
          <RelatedProducts product={product} />
        </Suspense>
      </section>
    </div>
  );
}
