import { SlidersHorizontal } from "lucide-react";
import PageHeader from "../../components/PageHeader";
import Placeholder from "../../components/Placeholder";

export const metadata = { title: "Manage" };

export default function Manage() {
  return (
    <div className="shell py-14 md:py-20">
      <PageHeader eyebrow="Catalog tools" title="Manage" accent="products">
        A workspace for keeping your hardware collection up to date.
      </PageHeader>
      <Placeholder icon={SlidersHorizontal} title="Management panel coming soon">
        The upcoming panel will let you add products, review their specifications, edit listings, and remove old gear.
      </Placeholder>
    </div>
  );
}
