"use client";

import { createContext, useContext, useRef, useState } from "react";

export type BagItem = {
  sku: string;
  label: string;
  quantity: number;
  maxQuantity: number;
};

type AddResult = "added" | "limit";

type BagContextValue = {
  items: BagItem[];
  count: number;
  add: (item: { sku: string; label: string; maxQuantity: number }) => AddResult;
  remove: (sku: string) => void;
  open: () => void;
};

const BagContext = createContext<BagContextValue | null>(null);

export function useBag() {
  const value = useContext(BagContext);
  if (!value) throw new Error("useBag must be used inside BagProvider");
  return value;
}

const money = (n: number) =>
  new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" }).format(n);

export function BagProvider({
  productName,
  unitPrice,
  children,
}: {
  productName: string;
  unitPrice: number;
  children: React.ReactNode;
}) {
  const [items, setItems] = useState<BagItem[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const count = items.reduce((n, i) => n + i.quantity, 0);

  function add(item: { sku: string; label: string; maxQuantity: number }): AddResult {
    const existing = items.find((i) => i.sku === item.sku);
    if (existing && existing.quantity >= existing.maxQuantity) return "limit";
    setItems((prev) =>
      existing
        ? prev.map((i) => (i.sku === item.sku ? { ...i, quantity: i.quantity + 1 } : i))
        : [...prev, { ...item, quantity: 1 }],
    );
    return "added";
  }

  function remove(sku: string) {
    setItems((prev) => prev.filter((i) => i.sku !== sku));
  }

  function open() {
    dialogRef.current?.showModal();
  }

  function close() {
    dialogRef.current?.close();
  }

  return (
    <BagContext.Provider value={{ items, count, add, remove, open }}>
      {children}
      <dialog
        ref={dialogRef}
        aria-labelledby="bag-heading"
        onClick={(e) => {
          if (e.target === e.currentTarget) close();
        }}
        className="fixed inset-x-0 top-auto bottom-0 m-0 mx-auto max-h-[80dvh] w-full max-w-page rounded-t-3xl bg-page p-0 text-ink backdrop:bg-black/40"
      >
        <div className="px-gutter pt-gutter pb-[calc(var(--spacing-gutter)+env(safe-area-inset-bottom))]">
          <div className="flex items-center justify-between">
            <h2 id="bag-heading" className="text-title font-medium">
              Your bag
            </h2>
            <button
              type="button"
              onClick={close}
              aria-label="Close bag"
              className="flex size-tap items-center justify-center rounded-full hover:bg-hover active:bg-pressed"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>

          {items.length === 0 ? (
            <p className="py-gutter text-body text-muted">Your bag is empty.</p>
          ) : (
            <>
              <ul className="mt-gap divide-y divide-hairline border-y border-hairline">
                {items.map((i) => (
                  <li key={i.sku} className="flex items-center justify-between gap-gap py-3">
                    <div className="min-w-0">
                      <p className="truncate text-body font-medium">{productName}</p>
                      <p className="text-small text-muted">
                        {i.label} · Qty {i.quantity}
                      </p>
                    </div>
                    <div className="flex shrink-0 items-center gap-gap">
                      <span className="text-body">{money(unitPrice * i.quantity)}</span>
                      <button
                        type="button"
                        onClick={() => remove(i.sku)}
                        aria-label={`Remove ${i.label} from bag`}
                        className="h-tap rounded-control px-3 text-small font-medium underline hover:bg-hover active:bg-pressed"
                      >
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
              <p className="flex justify-between py-3 text-body font-medium">
                <span>Subtotal</span>
                <span>{money(unitPrice * count)}</span>
              </p>
              <p className="text-small text-muted">
                Checkout isn&apos;t part of this practice page.
              </p>
            </>
          )}

          <button
            type="button"
            onClick={close}
            className="mt-gutter h-control w-full rounded-full bg-ink text-body font-medium text-on-selected hover:bg-ink-hover active:bg-ink-pressed"
          >
            Continue shopping
          </button>
        </div>
      </dialog>
    </BagContext.Provider>
  );
}

export function BagButton() {
  const { count, open } = useBag();
  return (
    <button
      type="button"
      onClick={open}
      aria-label={count === 0 ? "Bag, empty" : `Bag, ${count} ${count === 1 ? "item" : "items"}`}
      className="relative flex size-tap items-center justify-center rounded-full hover:bg-hover active:bg-pressed"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M5 8h14l-1 12H6L5 8z" />
        <path d="M9 8V6a3 3 0 016 0v2" />
      </svg>
      {count > 0 && (
        <span
          aria-hidden="true"
          className="absolute top-0.5 right-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-ink px-1 text-small leading-5 font-medium text-on-selected"
        >
          {count}
        </span>
      )}
    </button>
  );
}
