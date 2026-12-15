const productsUrl = "https://api.restful-api.dev/objects";

function isProduct(item) {
  return (
    (typeof item?.id === "string" || typeof item?.id === "number") &&
    String(item.id).trim().length > 0 &&
    typeof item.name === "string" &&
    item.name.trim().length > 0
  );
}

export async function getProducts() {
  try {
    const response = await fetch(productsUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) throw new Error("Product request failed");

    const products = await response.json();
    if (!Array.isArray(products)) throw new Error("Invalid product list");

    return { products: products.filter(isProduct), error: null };
  } catch {
    return {
      products: [],
      error: "We couldn’t load the products. Please refresh the page to try again.",
    };
  }
}

export async function getProductById(id) {
  try {
    const response = await fetch(`${productsUrl}/${encodeURIComponent(id)}`, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (response.status === 404 || response.status === 204) {
      return { product: null, notFound: true, error: null };
    }
    if (!response.ok) throw new Error("Product request failed");

    const product = await response.json();
    if (product == null) return { product: null, notFound: true, error: null };
    if (!isProduct(product)) throw new Error("Invalid product");

    return { product, notFound: false, error: null };
  } catch {
    return {
      product: null,
      notFound: false,
      error: "We couldn’t load this product. Please refresh the page to try again.",
    };
  }
}

const currency = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export function formatPrice(price) {
  return typeof price === "number" ? currency.format(price) : price;
}

export function normalizeSpecs(data) {
  const specs = [];
  let price = null;

  for (const [key, rawValue] of Object.entries(data ?? {})) {
    if (rawValue == null || typeof rawValue === "object") continue;

    const value = String(rawValue).trim();
    const field = key.trim().replace(/[_\s]+/g, " ");
    if (!field || !value) continue;

    if (field.toLowerCase() === "price") {
      price = Number.isFinite(Number(value)) ? Number(value) : value;
    } else if (field.toLowerCase() === "capacity gb") {
      specs.push({ label: "Capacity", value: /gb$/i.test(value) ? value : value + " GB" });
    } else {
      const label = field[0].toUpperCase() + field.slice(1);
      specs.push({ label, value });
    }
  }

  return { specs, price };
}
