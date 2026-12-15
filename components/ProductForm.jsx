import { useEffect, useRef, useState } from "react";
import { Plus, Save, SquarePen } from "lucide-react";
import { normalizeSpecs } from "../lib/api";

const inputClass = "mt-2 block min-h-12 w-full rounded-xl border border-white/15 bg-white/4 px-4 py-3 text-base font-normal text-white placeholder:text-slate-400 focus:border-indigo-400 focus:outline-2 focus:outline-offset-2 focus:outline-indigo-400/40 aria-invalid:border-rose-400";
const optionalFields = [
  { name: "color", label: "Color", placeholder: "Graphite" },
  { name: "capacity", label: "Capacity", placeholder: "256 GB" },
  { name: "category", label: "Category", placeholder: "Smartphone" },
];

function getFields(product) {
  const { specs, price } = normalizeSpecs(product?.data);
  const fields = optionalFields.map((field) => ({ ...field, value: "" }));
  let notes = "";

  for (const { label, value } of specs) {
    const key = label.toLowerCase();
    const field = fields.find((item) => item.name === key);
    if (field) {
      field.value = value;
    } else if (key === "notes") {
      notes = value;
    } else {
      // Keep model-specific specs editable when duplicating demo products.
      fields.push({ name: label, label, value });
    }
  }
  return { fields, price, notes };
}

export default function ProductForm({ product, editing, busy, saving, onSave, onCancel }) {
  const formRef = useRef(null);
  const [errors, setErrors] = useState({});
  const { fields, price, notes } = getFields(product);
  const Icon = editing ? SquarePen : Plus;

  useEffect(() => {
    if (product) {
      formRef.current.scrollIntoView({ block: "start" });
      formRef.current.elements.namedItem("name").focus({ preventScroll: true });
    }
  }, [product]);

  function clearError(event) {
    const input = event.target;
    if (errors[input.name] && input.validity.valid && (!input.required || input.value.trim())) {
      setErrors((previous) => ({ ...previous, [input.name]: null }));
    }
  }

  function handleSubmit(event) {
    event.preventDefault();
    if (busy) return;

    const form = event.currentTarget;
    const values = new FormData(form);
    const name = values.get("name").trim();
    const priceInput = form.elements.namedItem("price");
    const issues = {};
    if (!name) issues.name = "Enter a product name.";
    if (!priceInput.validity.valid) {
      issues.price = "Enter a non-negative price with up to two decimal places.";
    }
    setErrors(issues);
    const firstIssue = Object.keys(issues)[0];
    if (firstIssue) {
      form.elements.namedItem(firstIssue).focus();
      return;
    }

    const data = {};
    if (priceInput.value !== "") data.price = priceInput.valueAsNumber;
    for (const key of [...fields.map((field) => field.name), "notes"]) {
      const value = values.get(key).trim();
      if (value) data[key] = value;
    }
    onSave({ name, data: Object.keys(data).length ? data : null });
  }

  return (
    <form
      ref={formRef}
      aria-labelledby="editor-title"
      className="panel min-w-0 scroll-mt-5 p-5 sm:p-7"
      onSubmit={handleSubmit}
      onChange={clearError}
      noValidate
    >
      <h2 id="editor-title" className="flex items-center gap-3 text-2xl font-semibold tracking-tight">
        <Icon size={23} className="text-indigo-300" aria-hidden="true" />
        {editing ? "Edit product" : "Create product"}
      </h2>
      <p className="mt-2 text-sm text-muted">Only the product name is required.</p>
      <fieldset disabled={saving} className="mt-6 grid min-w-0 gap-4 text-sm font-medium sm:grid-cols-2">
        <legend className="sr-only">Product details</legend>
        <div className="sm:col-span-2">
          <label htmlFor="product-name">Product name</label>
          <input
            id="product-name"
            name="name"
            required
            defaultValue={product?.name}
            placeholder="Google Pixel 8"
            className={inputClass}
            aria-invalid={!!errors.name}
            aria-describedby={errors.name ? "name-error" : undefined}
          />
          {errors.name && <span role="alert" id="name-error" className="mt-2 block text-rose-300">{errors.name}</span>}
        </div>
        <div>
          <label htmlFor="product-price">Price (USD)</label>
          <input
            id="product-price"
            name="price"
            type="number"
            min="0"
            step="0.01"
            inputMode="decimal"
            defaultValue={price ?? ""}
            placeholder="0.00"
            className={inputClass}
            aria-invalid={!!errors.price}
            aria-describedby={errors.price ? "price-error" : undefined}
          />
          {errors.price && <span role="alert" id="price-error" className="mt-2 block text-rose-300">{errors.price}</span>}
        </div>
        {fields.map(({ name, label, placeholder, value }) => (
          <label key={name} className="min-w-0 wrap-anywhere">
            {label}
            <input name={name} defaultValue={value} placeholder={placeholder} className={inputClass} />
          </label>
        ))}
        <label className="sm:col-span-2">
          Extra specs or notes
          <textarea name="notes" defaultValue={notes} rows={3} placeholder="Battery life, connectivity, accessories…" className={inputClass} />
        </label>
      </fieldset>
      <div className="mt-6 flex flex-wrap gap-3">
        <button type="submit" disabled={busy} className="button button-primary grow cursor-pointer disabled:cursor-wait disabled:opacity-60">
          {editing ? <Save size={18} aria-hidden="true" /> : <Plus size={18} aria-hidden="true" />}
          {saving ? "Saving…" : editing ? "Save changes" : "Create product"}
        </button>
        {product && (
          <button type="button" className="button button-secondary cursor-pointer" disabled={busy} onClick={onCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}
