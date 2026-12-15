const productsUrl = "https://api.restful-api.dev/objects";

function isProduct(item) {
  return (
    (typeof item?.id === "string" || typeof item?.id === "number") &&
    String(item.id).trim().length > 0 &&
    typeof item.name === "string" &&
    item.name.trim().length > 0
  );
}

function productUrl(id) {
  return `${productsUrl}/${encodeURIComponent(id)}`;
}

async function request(url, { method = "GET", payload, allowMissing = false } = {}) {
  let response;
  try {
    response = await fetch(url, {
      method,
      cache: "no-store",
      signal: AbortSignal.timeout(8000),
      headers: payload ? { "Content-Type": "application/json" } : undefined,
      body: payload ? JSON.stringify(payload) : undefined,
    });
  } catch {
    throw new Error("Couldn’t reach the product API. Please try again.");
  }

  if (allowMissing && response.status === 404) return null;
  if (!response.ok) {
    const body = await response.json().catch(() => null);
    if (response.status === 429 || /request limit/i.test(body?.error)) {
      throw new Error("The public API has reached its request limit. Please try again later.");
    }
    throw new Error(`The product API returned an error (${response.status}). Please try again.`);
  }
  if (response.status === 204 || method === "DELETE") return null;
  try {
    return await response.json();
  } catch {
    throw new Error("The product API returned an unreadable response. Please try again.");
  }
}

async function getProductList(url) {
  const products = await request(url);
  if (!Array.isArray(products)) throw new Error("The API returned an invalid product list.");
  return products.filter(isProduct);
}

export async function getProducts() {
  try {
    return { products: await getProductList(productsUrl), error: null };
  } catch (error) {
    return { products: [], error: error.message };
  }
}

export async function getProductById(id) {
  try {
    const product = await request(productUrl(id), { allowMissing: true });
    if (product == null) return { product: null, notFound: true, error: null };
    if (!isProduct(product)) throw new Error("The API returned an invalid product.");

    return { product, notFound: false, error: null };
  } catch (error) {
    return { product: null, notFound: false, error: error.message };
  }
}

export async function getProductsByIds(ids) {
  if (!ids.length) return [];

  const query = new URLSearchParams();
  for (const id of ids) query.append("id", id);
  const products = await getProductList(`${productsUrl}?${query}`);

  // The API may return a different order or omit deleted products.
  const byId = new Map(products.map((item) => [String(item.id), item]));
  return ids.map((id) => byId.get(String(id))).filter(Boolean);
}

async function saveProduct(url, method, payload) {
  const product = await request(url, { method, payload });
  if (!isProduct(product)) throw new Error("The API didn’t return a valid saved product.");
  return product;
}

export function createProduct(payload) {
  return saveProduct(productsUrl, "POST", payload);
}

export function updateProduct(id, payload) {
  return saveProduct(productUrl(id), "PUT", payload);
}

export function deleteProduct(id) {
  return request(productUrl(id), { method: "DELETE" });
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
