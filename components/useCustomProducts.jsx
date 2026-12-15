"use client";

import { useEffect, useState } from "react";
import { getProductsByIds } from "../lib/api";

const storageKey = "techvault_custom_ids";

function readIds() {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return [];

  let ids;
  try {
    ids = JSON.parse(saved);
  } catch {
    return [];
  }
  if (!Array.isArray(ids)) return [];

  // Never expose edit or delete controls for the API's read-only IDs.
  const customIds = ids
    .filter((id) => typeof id === "string" || typeof id === "number")
    .map((id) => String(id).trim())
    .filter((id) => id && !/^(?:[1-9]|1[0-3])$/.test(id));
  return [...new Set(customIds)];
}

export function updateStoredIds(id, action) {
  const key = String(id);
  const ids = readIds().filter((value) => value !== key);
  if (action === "add") ids.unshift(key);
  localStorage.setItem(storageKey, JSON.stringify(ids));
}

export default function useCustomProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let latestRequest = 0;

    async function load() {
      const request = ++latestRequest;
      setLoading(true);
      setError("");
      try {
        const items = await getProductsByIds(readIds());
        if (request === latestRequest) setProducts(items);
      } catch (error) {
        if (request === latestRequest) {
          setError(error.name === "SecurityError" ? "Browser storage is unavailable." : error.message);
        }
      } finally {
        if (request === latestRequest) setLoading(false);
      }
    }

    function onStorage(event) {
      if (event.key === storageKey || event.key === null) load();
    }

    load();
    window.addEventListener("storage", onStorage);
    return () => {
      latestRequest++;
      window.removeEventListener("storage", onStorage);
    };
  }, []);

  return { products, setProducts, loading, error };
}
