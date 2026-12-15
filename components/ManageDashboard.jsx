"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight, CheckCircle2, CircleAlert, CopyPlus, LockKeyhole,
  PackageOpen, Pencil, Trash2,
} from "lucide-react";
import { createProduct, deleteProduct, formatPrice, normalizeSpecs, updateProduct } from "../lib/api";
import ProductForm from "./ProductForm";
import ProductImage from "./ProductImage";
import useCustomProducts, { updateStoredIds } from "./useCustomProducts";

const actionClass = "button button-secondary min-h-11 cursor-pointer gap-2 px-3.5 text-sm disabled:cursor-wait disabled:opacity-60";

function ProductRow({ item, children }) {
  const { specs, price } = normalizeSpecs(item.data);
  const summary = specs.slice(0, 2).map(({ value }) => value);
  if (price != null) summary.unshift(formatPrice(price));

  return (
    <li className="@container py-4 first:pt-0 last:pb-0">
      <div className="flex flex-col gap-4 @min-[30rem]:flex-row @min-[30rem]:items-center @min-[30rem]:justify-between">
        <Link
          href={`/products/${encodeURIComponent(item.id)}`}
          prefetch={false}
          className="group flex min-w-0 items-center gap-4 rounded-lg hover:text-cyan-300"
        >
          <div className="product-visual size-16 shrink-0 rounded-xl border border-line p-1 [&>img]:size-14 [&>svg]:size-8">
            <ProductImage name={item.name} />
          </div>
          <div className="min-w-0 wrap-anywhere">
            <h3 className="font-semibold tracking-tight">
              {item.name}
              <ArrowUpRight className="ml-1 inline text-indigo-300 group-hover:text-cyan-300" size={16} aria-hidden="true" />
            </h3>
            <p className="mt-1 line-clamp-2 text-sm text-muted">{summary.join(" · ") || "Specs pending"}</p>
          </div>
        </Link>
        <div className="flex shrink-0 flex-wrap gap-2">{children}</div>
      </div>
    </li>
  );
}

function Feedback({ message, error }) {
  const banner = useRef(null);
  const Icon = error ? CircleAlert : CheckCircle2;

  useEffect(() => {
    banner.current.focus({ preventScroll: true });
    banner.current.scrollIntoView({ block: "nearest" });
  }, [message]);

  return (
    <p
      ref={banner}
      tabIndex={-1}
      role={error ? "alert" : "status"}
      className={`mt-5 flex scroll-m-5 items-start gap-3 rounded-xl border p-4 text-sm wrap-anywhere ${
        error ? "border-rose-400/25 bg-rose-400/10 text-rose-200" : "border-cyan-300/20 bg-cyan-300/10 text-cyan-200"
      }`}
    >
      <Icon size={18} className="shrink-0" aria-hidden="true" />
      {message}
    </p>
  );
}

export default function ManageDashboard({ demoProducts, fetchError }) {
  const { products, setProducts, loading, error } = useCustomProducts();
  const editorTrigger = useRef(null);
  const [editor, setEditor] = useState({ key: 0 });
  const [feedback, setFeedback] = useState(null);
  const [saving, setSaving] = useState(false);
  const [deletingId, setDeletingId] = useState(null);
  const busy = loading || saving || deletingId !== null;

  function openForm(product = null, editing = false) {
    if (product) editorTrigger.current = document.activeElement;
    // A fresh form resets the inputs even when duplicating the same item twice.
    setEditor((previous) => ({ key: previous.key + 1, product, editing }));
    setFeedback(null);
  }

  function cancelForm() {
    openForm();
    editorTrigger.current?.focus();
  }

  function recordChange(item, action, message) {
    try {
      updateStoredIds(item.id, action);
      setFeedback({ message });
    } catch {
      setFeedback({
        error: true,
        message: `${message} This browser couldn’t save the ID list. Product ID ${item.id}.`,
      });
    }
  }

  async function handleSave(payload) {
    setSaving(true);
    setFeedback(null);
    try {
      if (editor.editing) {
        const updated = await updateProduct(editor.product.id, payload);
        setProducts((items) => items.map((item) => item.id === editor.product.id ? updated : item));
        openForm();
        setFeedback({ message: `Updated ${updated.name}.` });
      } else {
        const created = await createProduct(payload);
        setProducts((items) => [created, ...items]);
        openForm();
        recordChange(created, "add", `Added ${created.name} to your catalog.`);
      }
    } catch (error) {
      setFeedback({ error: true, message: `Couldn’t save the product. ${error.message}` });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(item) {
    if (!window.confirm(`Delete “${item.name}”? This can’t be undone.`)) return;

    setDeletingId(item.id);
    setFeedback(null);
    try {
      await deleteProduct(item.id);
      setProducts((items) => items.filter((product) => product.id !== item.id));
      if (editor.product?.id === item.id) openForm();
      recordChange(item, "remove", `Deleted ${item.name}.`);
    } catch (error) {
      setFeedback({ error: true, message: `Couldn’t delete ${item.name}. ${error.message}` });
    } finally {
      setDeletingId(null);
    }
  }

  return (
    <>
      <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
        <ProductForm
          key={editor.key}
          product={editor.product}
          editing={editor.editing}
          busy={busy}
          saving={saving}
          onSave={handleSave}
          onCancel={cancelForm}
        />
        <section aria-labelledby="custom-title" className="panel min-w-0 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 id="custom-title" className="text-2xl font-semibold tracking-tight">Your products</h2>
            <Link href="/products" className="inline-flex items-center gap-1 text-sm font-medium text-indigo-300 hover:text-cyan-300">
              View catalog <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
          </div>
          <p className="mt-2 text-sm leading-relaxed text-muted">Products you add here appear in the catalog on this browser.</p>
          {feedback && <Feedback {...feedback} />}
          {loading && <p className="mt-6 text-muted" role="status">Loading custom products…</p>}
          {error && <p className="mt-6 text-rose-300" role="alert">Couldn’t load your products. {error}</p>}
          {!loading && !error && !products.length && (
            <div className="mt-6 rounded-xl border border-dashed border-white/15 px-5 py-12 text-center">
              <PackageOpen size={36} className="mx-auto text-indigo-300" aria-hidden="true" />
              <h3 className="mt-4 text-lg font-semibold tracking-tight">No custom products yet</h3>
              <p className="mt-2 text-sm text-muted">Create a product or duplicate a demo item below.</p>
            </div>
          )}
          {products.length > 0 && (
            <ul className="mt-6 divide-y divide-line">
              {products.map((item) => (
                <ProductRow key={item.id} item={item}>
                  <button type="button" className={actionClass} disabled={busy} onClick={() => openForm(item, true)}>
                    <Pencil size={16} aria-hidden="true" />
                    Edit<span className="sr-only"> {item.name}</span>
                  </button>
                  <button type="button" className={`${actionClass} text-rose-300 hover:border-rose-400/40`} disabled={busy} onClick={() => handleDelete(item)}>
                    <Trash2 size={16} aria-hidden="true" />
                    {deletingId === item.id ? "Deleting…" : "Delete"}<span className="sr-only"> {item.name}</span>
                  </button>
                </ProductRow>
              ))}
            </ul>
          )}
        </section>
      </div>

      <section className="mt-12 md:mt-16" aria-labelledby="demo-title">
        <div className="mb-6 flex flex-wrap items-center gap-4">
          <h2 id="demo-title" className="text-3xl font-bold tracking-tight md:text-4xl">
            Demo <span className="gradient-text">products</span>
          </h2>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/4 px-3 py-1.5 text-xs font-medium text-muted">
            <LockKeyhole size={14} aria-hidden="true" /> Read-only
          </span>
        </div>
        {fetchError ? (
          <p className="panel p-6 text-rose-300" role="alert">{fetchError}</p>
        ) : demoProducts.length ? (
          <ul className="panel divide-y divide-line p-5 sm:p-7">
            {demoProducts.map((item) => (
              <ProductRow key={item.id} item={item}>
                <button type="button" className={actionClass} disabled={busy} onClick={() => openForm(item)}>
                  <CopyPlus size={17} aria-hidden="true" />
                  Duplicate to Editable<span className="sr-only"> {item.name}</span>
                </button>
              </ProductRow>
            ))}
          </ul>
        ) : (
          <p className="panel p-6 text-muted">No demo products are available.</p>
        )}
      </section>
    </>
  );
}
