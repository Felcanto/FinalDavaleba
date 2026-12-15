const productsUrl = "https://api.restful-api.dev/objects";

export async function getProducts() {
  try {
    const response = await fetch(productsUrl, {
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
    });

    if (!response.ok) throw new Error("Product request failed");

    const products = await response.json();
    if (!Array.isArray(products)) throw new Error("Invalid product list");

    const validProducts = products.filter(
      (item) =>
        (typeof item?.id === "string" || typeof item?.id === "number") &&
        String(item.id).trim() &&
        typeof item.name === "string" &&
        item.name.trim(),
    );

    return { products: validProducts, error: null };
  } catch {
    return {
      products: [],
      error: "We couldn’t load the products. Please refresh the page to try again.",
    };
  }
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
