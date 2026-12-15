import Link from "next/link";
import { ArrowRight, House, SearchX } from "lucide-react";
import StatusPanel from "../components/StatusPanel";

export const metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <StatusPanel
      icon={SearchX}
      title={<><span className="gradient-text">404</span> Page not found</>}
      message="This page may have moved, or the product may no longer be in the catalog."
    >
      <Link href="/" className="button button-secondary">
        <House size={18} aria-hidden="true" />
        Home
      </Link>
      <Link href="/products" className="button button-primary">
        Catalog
        <ArrowRight size={18} aria-hidden="true" />
      </Link>
    </StatusPanel>
  );
}
