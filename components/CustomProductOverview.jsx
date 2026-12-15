"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { getStoredProduct } from "../lib/api";
import ProductOverview from "./ProductOverview";

export default function CustomProductOverview({ id, product, error }) {
  const [cached, setCached] = useState();

  useEffect(() => {
    function refresh() {
      try {
        setCached(getStoredProduct(id));
      } catch {
        setCached(null);
      }
    }
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [id]);

  const current = cached?.localOnly ? cached : product ?? cached;
  if (current) return <ProductOverview product={current} />;
  if (cached === undefined) return <p role="status">Loading product…</p>;
  if (!error) notFound();

  return (
    <section className="panel p-6">
      <h1 className="text-2xl font-bold">Product unavailable</h1>
      <p role="alert" className="mt-3 text-muted">{error}</p>
    </section>
  );
}
