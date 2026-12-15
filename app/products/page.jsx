import PageHeader from "../../components/PageHeader";
import ProductCatalog from "../../components/ProductCatalog";
import { getProducts } from "../../lib/api";

export const metadata = { title: "Catalog" };

export default async function Catalog() {
  const { products, error } = await getProducts();

  return (
    <div className="shell py-14 md:py-20">
      <PageHeader eyebrow="Gadgets & Hardware" title="Product" accent="catalog">
        Browse by brand or search for a model, color, or storage capacity.
      </PageHeader>
      <ProductCatalog initialProducts={products} fetchError={error} />
    </div>
  );
}
