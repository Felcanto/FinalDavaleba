"use client";

import { useState } from "react";
import { CircleAlert, Search, SearchX } from "lucide-react";
import { normalizeSpecs } from "../lib/api";
import ProductCard from "./ProductCard";

const brands = ["Apple", "Google", "Samsung", "Beats"];

function getBrand(name) {
  const firstWord = name.trim().split(/\s+/)[0].toLowerCase();
  return brands.find((brand) => brand.toLowerCase() === firstWord) ?? "Other";
}

function matchesSearch(item, query) {
  if (!query || item.name.toLowerCase().includes(query)) return true;

  const { specs, price } = normalizeSpecs(item.data);
  return (
    specs.some(({ value }) => value.toLowerCase().includes(query)) ||
    String(price ?? "").toLowerCase().includes(query)
  );
}

export default function ProductCatalog({ initialProducts, fetchError }) {
  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("All");
  const [specsOnly, setSpecsOnly] = useState(false);

  function resetFilters() {
    setSearch("");
    setBrand("All");
    setSpecsOnly(false);
  }

  if (fetchError) {
    return (
      <p role="alert" className="panel flex items-center gap-3 p-6">
        <CircleAlert className="shrink-0 text-rose-300" aria-hidden="true" />
        {fetchError}
      </p>
    );
  }

  if (!initialProducts.length) {
    return <p className="panel p-6 text-muted">No products are available yet.</p>;
  }

  const query = search.trim().toLowerCase();
  const filteredProducts = initialProducts.filter(
    (item) =>
      (brand === "All" || getBrand(item.name) === brand) &&
      (!specsOnly || item.data != null) &&
      matchesSearch(item, query),
  );

  return (
    <section aria-labelledby="catalog-title">
      <h2 id="catalog-title" className="sr-only">Browse products</h2>
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:gap-8">
        <label className="relative flex flex-1 items-center">
          <span className="sr-only">Search by product name or spec value</span>
          <Search size={20} aria-hidden="true" className="absolute left-4 text-slate-400" />
          <input
            type="search"
            placeholder="Search products or specs"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            className="h-13 w-full rounded-xl border border-white/15 bg-white/4 pr-4 pl-12 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-400/40"
          />
        </label>
        <label className="flex min-h-10 w-fit cursor-pointer items-center gap-3 text-sm font-medium">
          <input
            type="checkbox"
            role="switch"
            checked={specsOnly}
            onChange={(event) => setSpecsOnly(event.target.checked)}
            className="specs-toggle"
          />
          Only with specs
        </label>
      </div>

      <div className="mt-4 mb-7 flex flex-wrap items-center justify-between gap-4 md:mt-6">
        <div role="group" aria-label="Filter by brand" className="grid w-full grid-cols-3 gap-2 sm:flex sm:w-auto sm:flex-wrap">
          {["All", ...brands, "Other"].map((option) => (
            <button
              key={option}
              type="button"
              aria-pressed={brand === option}
              onClick={() => setBrand(option)}
              className="brand-filter"
            >
              {option}
            </button>
          ))}
        </div>
        <p role="status" className="text-sm text-muted tabular-nums">
          {filteredProducts.length} {filteredProducts.length === 1 ? "product" : "products"}
        </p>
      </div>

      {filteredProducts.length ? (
        <div className="product-grid">
          {filteredProducts.map((item, index) => (
            <ProductCard key={item.id} item={item} eager={index < 4} />
          ))}
        </div>
      ) : (
        <div className="panel flex flex-col items-center px-5 py-14 text-center">
          <SearchX className="text-indigo-300" size={36} aria-hidden="true" />
          <h3 className="mt-4 text-xl font-semibold tracking-tight">No matching products</h3>
          <p className="mt-2 text-muted">Try another search or clear your filters.</p>
          <button type="button" className="button button-primary mt-6 cursor-pointer" onClick={resetFilters}>
            Reset filters
          </button>
        </div>
      )}
    </section>
  );
}
