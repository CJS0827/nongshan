"use client";

// 购物车：存在浏览器的 localStorage，刷新页面也不会消失。
// 只保存「产品 id + 数量」，价格永远从产品资料读取，避免被人改价格。

import { useSyncExternalStore } from "react";
import type { Product } from "./products";

export type CartItem = { id: string; qty: number };
export type CartLine = CartItem & { product: Product; lineTotal: number };

const STORAGE_KEY = "jr-cart-v1";
const MAX_QTY = 99;
const EMPTY: CartItem[] = [];

let items: CartItem[] = EMPTY;
let loaded = false;
const listeners = new Set<() => void>();

function sanitize(value: unknown): CartItem[] {
  if (!Array.isArray(value)) return EMPTY;
  return value
    .filter(
      (i): i is CartItem =>
        typeof i?.id === "string" && Number.isInteger(i?.qty) && i.qty > 0,
    )
    .map((i) => ({ id: i.id, qty: Math.min(i.qty, MAX_QTY) }));
}

function load() {
  if (loaded || typeof window === "undefined") return;
  loaded = true;
  try {
    items = sanitize(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"));
  } catch {
    items = EMPTY;
  }
}

function emit() {
  listeners.forEach((l) => l());
}

function save(next: CartItem[]) {
  items = next;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
  } catch {
    // 无痕模式等情况下可能无法存储，购物车仍可在本页使用
  }
  emit();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  // 其他分页改了购物车时同步
  const onStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      loaded = false;
      load();
      emit();
    }
  };
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", onStorage);
  };
}

function getSnapshot() {
  load();
  return items;
}

function getServerSnapshot() {
  return EMPTY;
}

export const cartActions = {
  add(id: string, qty = 1) {
    load();
    const existing = items.find((i) => i.id === id);
    save(
      existing
        ? items.map((i) => (i.id === id ? { ...i, qty: Math.min(i.qty + qty, MAX_QTY) } : i))
        : [...items, { id, qty: Math.min(qty, MAX_QTY) }],
    );
  },
  setQty(id: string, qty: number) {
    load();
    if (qty <= 0) return cartActions.remove(id);
    save(items.map((i) => (i.id === id ? { ...i, qty: Math.min(qty, MAX_QTY) } : i)));
  },
  remove(id: string) {
    load();
    save(items.filter((i) => i.id !== id));
  },
  clear() {
    save(EMPTY);
  },
  /** 移除已下架或已删除的产品 */
  prune(validIds: Set<string>) {
    load();
    if (items.some((i) => !validIds.has(i.id))) save(items.filter((i) => validIds.has(i.id)));
  },
};

/**
 * catalog：目前上架的产品（购物车页面从服务器传进来）。
 * 没传的话（例如导航栏只需要数量）lines 会是空的。
 */
export function useCart(catalog?: Product[]) {
  const cartItems = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);

  const lines: CartLine[] = cartItems.flatMap((item) => {
    const product = catalog?.find((p) => p.id === item.id);
    return product ? [{ ...item, product, lineTotal: product.price * item.qty }] : [];
  });

  return {
    lines,
    count: cartItems.reduce((sum, i) => sum + i.qty, 0),
    subtotal: lines.reduce((sum, l) => sum + l.lineTotal, 0),
    ...cartActions,
  };
}
