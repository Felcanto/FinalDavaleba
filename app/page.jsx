import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, Layers, SlidersHorizontal, SquarePen } from "lucide-react";
import ProductCard from "../components/ProductCard";
import { getProducts } from "../lib/api";

const features = [
  {
    title: "Organized catalog",
    description: "Browse by category, from audio gear and peripherals to PC components.",
    icon: Layers,
    accent: "text-indigo-400",
  },
  {
    title: "Detailed specs",
    description: "Check the details that matter, like switch type, connectivity, and battery life.",
    icon: Cpu,
    accent: "text-cyan-400",
  },
  {
    title: "Easy management",
    description: "Add new gear, update product details, and remove items you no longer use.",
    icon: SquarePen,
    accent: "text-violet-400",
  },
];

export default async function Home() {
  const { products, error } = await getProducts();

  return (
    <div className="overflow-clip">
      <section className="hero shell" aria-labelledby="hero-title">
        <div className="relative z-1">
          <p className="eyebrow">Gadgets &amp; Hardware</p>
          <h1 id="hero-title" className="hero-title font-bold">
            All your tech.<br />
            <span className="gradient-text">One vault.</span>
          </h1>
          <p className="hero-description text-muted">
            Explore gadgets, check specs, and manage your hardware collection in one place.
          </p>
          <div className="mt-8 flex flex-wrap gap-3 sm:gap-4">
            <Link href="/products" className="button button-primary group">
              Explore Catalog
              <ArrowRight size={19} className="motion-safe:transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
            </Link>
            <Link href="/manage" className="button button-secondary">
              <SlidersHorizontal size={18} aria-hidden="true" />
              Manage
            </Link>
          </div>
        </div>

        <figure className="keyboard">
          <Image
            src="/keyboard.webp"
            width={1602}
            height={1014}
            alt="Compact mechanical keyboard with indigo and cyan backlighting"
            className="relative w-full"
            unoptimized
            preload
          />
          <figcaption className="font-mono uppercase">
            <span className="callout callout-top">Mechanical</span>
            <span className="callout callout-bottom">RGB lighting</span>
          </figcaption>
        </figure>
      </section>

      <section aria-label="Feature highlights" className="shell grid gap-5 pb-14 md:grid-cols-3 lg:gap-6 lg:pb-20">
        {features.map(({ title, description, icon: Icon, accent }) => (
          <article key={title} className="panel feature relative overflow-hidden p-6 lg:p-7">
            <div className={accent}>
              <div className="icon-box">
                <Icon size={24} strokeWidth={1.8} aria-hidden="true" />
              </div>
            </div>
            <h2 className="mt-5 text-xl font-semibold tracking-tight">{title}</h2>
            <p className="mt-2 text-[0.975rem] leading-relaxed text-muted">{description}</p>
          </article>
        ))}
      </section>

      <section aria-labelledby="featured-title" className="shell pb-14 lg:pb-20">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <h2 id="featured-title" className="text-3xl font-bold tracking-tight md:text-4xl">
            Featured <span className="gradient-text">Hardware</span>
          </h2>
          <Link href="/products" className="inline-flex items-center gap-2 text-sm font-medium text-indigo-300 hover:text-cyan-300">
            View catalog <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </div>
        {error || products.length === 0 ? (
          <p className="panel p-6 text-muted">
            {error || "There’s no featured hardware available yet."}
          </p>
        ) : (
          <div className="product-grid">
            {products.slice(0, 4).map((item) => (
              <ProductCard key={item.id} item={item} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
