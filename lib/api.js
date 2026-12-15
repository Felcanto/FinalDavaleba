const productsUrl = "https://api.restful-api.dev/objects";
export const customItemsKey = "techvault_custom_items";

const FALLBACK_PRODUCTS = [
  { id: "1", name: "Google Pixel 6 Pro", data: { color: "Cloudy White", capacity: "128 GB" } },
  { id: "2", name: "Apple iPhone 12 Mini, 256GB, Blue", data: null },
  { id: "3", name: "Apple iPhone 12 Pro Max", data: { color: "Cloudy White", "capacity GB": 512 } },
  { id: "4", name: "Apple iPhone 11, 64GB", data: { price: 389.99, color: "Purple" } },
  { id: "5", name: "Samsung Galaxy Z Fold2", data: { price: 689.99, color: "Brown" } },
  { id: "6", name: "Apple AirPods", data: { generation: "3rd", price: 120 } },
  {
    id: "7", name: "Apple MacBook Pro 16",
    data: { year: 2019, price: 1849.99, "CPU model": "Intel Core i9", "Hard disk size": "1 TB" },
  },
  { id: "8", name: "Apple Watch Series 8", data: { "Strap Colour": "Elderberry", "Case Size": "41mm" } },
  {
    id: "9", name: "Beats Studio3 Wireless",
    data: { Color: "Red", Description: "High-performance wireless noise cancelling headphones" },
  },
  { id: "10", name: "Apple iPad Mini 5th Gen", data: { Capacity: "64 GB", "Screen size": 7.9 } },
  { id: "11", name: "Apple iPad Mini 5th Gen", data: { Capacity: "254 GB", "Screen size": 7.9 } },
  { id: "12", name: "Apple iPad Air", data: { Generation: "4th", Price: "419.99", Capacity: "64 GB" } },
  { id: "13", name: "Apple iPad Air", data: { Generation: "4th", Price: "519.99", Capacity: "256 GB" } },
];

export function isDemoId(id) {
  return FALLBACK_PRODUCTS.some((item) => item.id === String(id));
}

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

async function request(url, { method = "GET", payload } = {}) {
  const response = await fetch(url, {
    method,
    cache: "no-store",
    signal: AbortSignal.timeout(5000),
    headers: payload ? { "Content-Type": "application/json" } : undefined,
    body: payload ? JSON.stringify(payload) : undefined,
  });
  if (response.status === 404 && method === "GET") return null;
  if (!response.ok) throw new Error(`Product API returned ${response.status}.`);
  if (method !== "DELETE") return response.json();
}

async function getProductList(url) {
  const products = await request(url);
  if (!Array.isArray(products)) throw new Error("The API returned an invalid product list.");
  return products.filter(isProduct);
}

export async function getProducts() {
  try {
    const products = await getProductList(productsUrl);
    if (products.length) return { products, error: null };
  } catch {
    // The server can render the same catalog even when the public API is unavailable.
  }
  return { products: FALLBACK_PRODUCTS, error: null };
}

export async function getProductById(id) {
  const key = String(id);
  const demo = FALLBACK_PRODUCTS.find((item) => item.id === key);
  const cached = !demo && typeof window !== "undefined" ? getStoredProduct(key) : null;
  if (cached?.localOnly || key.startsWith("local-")) {
    return { product: cached, notFound: !cached, error: null };
  }

  try {
    const product = await request(productUrl(key));
    if (product === null) return { product: null, notFound: true, error: null };
    if (!isProduct(product) || String(product.id) !== key) throw new Error("Invalid product.");

    return { product, notFound: false, error: null };
  } catch {
    const product = demo ?? cached;
    return { product, notFound: false, error: product ? null : "Couldn’t reach the product API." };
  }
}

// Older installations stored only IDs. Keep those entries until a successful
// request can fill in their details, even if another item is saved first.
function readInventory() {
  if (typeof window === "undefined") return [];
  const saved = localStorage.getItem(customItemsKey);
  const raw = saved ?? localStorage.getItem("techvault_custom_ids");
  if (!raw) return [];

  let entries;
  try {
    entries = JSON.parse(raw);
  } catch {
    return [];
  }
  if (!Array.isArray(entries)) return [];

  const items = new Map();
  for (const entry of entries) {
    const item = saved === null ? { id: entry } : entry;
    if (typeof item?.id !== "string" && typeof item?.id !== "number") continue;
    const id = String(item.id).trim();
    if (id && !isDemoId(id)) items.set(id, { ...item, id });
  }
  return [...items.values()];
}

function writeInventory(items) {
  if (typeof window !== "undefined") {
    localStorage.setItem(customItemsKey, JSON.stringify(items));
  }
}

export function getCustomIds() {
  return readInventory().map((item) => item.id);
}

export function getStoredProduct(id) {
  return readInventory().find((item) => item.id === String(id) && isProduct(item)) ?? null;
}

export async function getProductsByIds(ids) {
  if (!ids.length) return [];

  const keys = ids.map(String);
  const inventory = readInventory();
  const byId = new Map(inventory.map((item) => [item.id, item]));
  const remoteIds = new Set(keys.filter((id) => !byId.get(id)?.localOnly && !id.startsWith("local-")));
  const ordered = (items) => keys.map((id) => items.get(id)).filter(isProduct);
  if (!remoteIds.size) return ordered(byId);

  const query = new URLSearchParams();
  for (const id of remoteIds) query.append("id", id);
  const products = await getProductList(`${productsUrl}?${query}`).catch(() => []);

  // Discard a stale response if another tab edited or deleted anything in flight.
  const current = readInventory();
  if (JSON.stringify(current) !== JSON.stringify(inventory)) {
    return ordered(new Map(current.map((item) => [item.id, item])));
  }
  for (const product of products) {
    const id = String(product.id);
    if (remoteIds.has(id)) byId.set(id, { ...product, id });
  }
  const refreshed = [...byId.values()].filter((item) => !isDemoId(item.id));
  if (JSON.stringify(refreshed) !== JSON.stringify(inventory)) writeInventory(refreshed);
  return ordered(byId);
}

async function saveProduct(payload, id) {
  let product;
  if (!id?.startsWith("local-")) {
    try {
      const saved = await request(id ? productUrl(id) : productsUrl, {
        method: id ? "PUT" : "POST", payload,
      });
      if (isProduct(saved) && !isDemoId(saved.id) && (!id || String(saved.id) === id)) {
        product = { ...saved, id: String(saved.id) };
      }
    } catch {
      // Preserve local edits across reloads even after the remote API recovers.
    }
  }
  product ??= { ...payload, id: id ?? `local-${crypto.randomUUID()}`, localOnly: true };
  const items = readInventory();
  const index = items.findIndex((item) => item.id === product.id);
  if (index < 0) items.unshift(product);
  else items[index] = product;
  writeInventory(items);
  return product;
}

export function createProduct(payload) {
  return saveProduct(payload);
}

export function updateProduct(id, payload) {
  return saveProduct(payload, String(id));
}

export async function deleteProduct(id) {
  const key = String(id);
  if (!key.startsWith("local-")) {
    try {
      await request(productUrl(key), { method: "DELETE" });
    } catch {
      // Removing the browser copy also drops the ID from future catalog requests.
    }
  }
  writeInventory(readInventory().filter((item) => item.id !== key));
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
