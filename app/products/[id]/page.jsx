import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, SlidersHorizontal } from "lucide-react";
import ProductCard from "../../../components/ProductCard";
import ProductOverview from "../../../components/ProductOverview";
import CustomProductOverview from "../../../components/CustomProductOverview";
import { getProductById, getProducts, isDemoId } from "../../../lib/api";

export const metadata = { title: "Product details" };

async function RelatedProducts({ product }) {
  const { products } = await getProducts();
  const [brand, model] = (product?.name ?? "").toLowerCase().split(/\s+/);

  function relevance(item) {
    const [itemBrand, itemModel] = item.name.toLowerCase().split(/\s+/);
    if (itemBrand !== brand) return 0;
    return itemModel === model ? 2 : 1;
  }

  const related = products
    .filter((item) => String(item.id) !== String(product?.id))
    .sort((a, b) => relevance(b) - relevance(a))
    .slice(0, 3);

  if (!related.length) {
    return <p className="panel p-6 text-muted">No related products are available yet.</p>;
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

  if (isMissing && !id.startsWith("local-")) notFound();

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

      {isDemoId(id) ? (
        <ProductOverview product={product} />
      ) : (
        <CustomProductOverview key={id} id={id} product={product} error={error} />
      )}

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
