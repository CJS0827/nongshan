"use client";

import { useState } from "react";
import { cartActions } from "@/lib/cart";
import { useDict } from "@/lib/i18n/client";

type Props = {
  productId: string;
  /** compact = 产品卡片上的小按钮；否则显示数量选择 */
  compact?: boolean;
};

export default function AddToCartButton({ productId, compact = false }: Props) {
  const [qty, setQty] = useState(1);
  const [added, setAdded] = useState(false);
  const t = useDict().cart;

  function handleAdd() {
    cartActions.add(productId, compact ? 1 : qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 1500);
  }

  const button = (
    <button
      type="button"
      onClick={handleAdd}
      className={`rounded-full font-semibold transition ${
        added
          ? "bg-forest-600 text-white"
          : "bg-gold-500 text-forest-900 hover:bg-gold-400"
      } ${compact ? "px-4 py-2 text-sm" : "flex-1 px-6 py-3"}`}
    >
      {added ? t.added : t.add}
    </button>
  );

  if (compact) return button;

  return (
    <div className="flex items-center gap-3">
      <QuantityInput value={qty} onChange={setQty} />
      {button}
    </div>
  );
}

export function QuantityInput({
  value,
  onChange,
}: {
  value: number;
  onChange: (qty: number) => void;
}) {
  const t = useDict().cart;
  const btn =
    "grid h-10 w-10 place-items-center text-lg text-forest-800 transition hover:bg-forest-50 disabled:opacity-30";
  return (
    <div className="flex items-center overflow-hidden rounded-full border border-forest-900/20 bg-white">
      <button type="button" className={btn} onClick={() => onChange(value - 1)} disabled={value <= 1} aria-label={t.decrease}>
        −
      </button>
      <span className="w-8 text-center font-semibold" aria-live="polite">
        {value}
      </span>
      <button type="button" className={btn} onClick={() => onChange(value + 1)} disabled={value >= 99} aria-label={t.increase}>
        +
      </button>
    </div>
  );
}
