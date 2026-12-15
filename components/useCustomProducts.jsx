"use client";

import { useEffect, useState } from "react";
import { customItemsKey, getCustomIds, getProductsByIds } from "../lib/api";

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
        const items = await getProductsByIds(getCustomIds());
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
      if (event.key === customItemsKey || event.key === null) load();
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
