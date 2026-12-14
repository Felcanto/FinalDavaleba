import { PackageOpen } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import Placeholder from "../../components/Placeholder";

export const metadata = { title: "Catalog" };

export default function Catalog() {
  return (
    <div className="shell py-14 md:py-20">
      <PageHeader eyebrow="Gadgets & Hardware" title="Product" accent="catalog">
        A collection of everyday gadgets, desktop peripherals, and PC components.
      </PageHeader>
      <Placeholder icon={PackageOpen} title="Products coming soon">
        We’ll connect the catalog data in the next update. Product listings and technical specifications will appear here.
      </Placeholder>
    </div>
  );
}
