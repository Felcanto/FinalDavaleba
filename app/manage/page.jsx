import ManageDashboard from "../../components/ManageDashboard";
import PageHeader from "../../components/PageHeader";
import { getProducts } from "../../lib/api";

export const metadata = { title: "Manage" };

export default async function Manage() {
  const { products, error } = await getProducts();

  return (
    <div className="shell py-14 md:py-20">
      <PageHeader eyebrow="Catalog tools" title="Manage" accent="products">
        Add gear, edit details, or make a copy of a demo product.
      </PageHeader>
      <ManageDashboard demoProducts={products} fetchError={error} />
    </div>
  );
}
