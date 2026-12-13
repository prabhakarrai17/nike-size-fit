"use client";

import { useEffect, useRef, useState } from "react";
import { useBag } from "./bag";

export type Size = {
  sku: string;
  men: string;
  women: string;
  label: string;
  status: "in_stock" | "low_stock" | "sold_out";
  quantity: number;
};

function accessibleName(s: Size) {
  const base = `${s.men}, ${s.women}`;
  if (s.status === "sold_out") return `${base}, sold out`;
  if (s.status === "low_stock") return `${base}, only ${s.quantity} left`;
  return base;
}

export function SizePicker({ sizes }: { sizes: Size[] }) {
  const [selectedSku, setSelectedSku] = useState<string | null>(null);
  const [message, setMessage] = useState("");
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null);
  const bag = useBag();
  const sectionRef = useRef<HTMLElement>(null);
  const buttonRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const selected = sizes.find((s) => s.sku === selectedSku) ?? null;
  const tabStopIndex = Math.max(
    0,
    sizes.findIndex((s) => s.sku === selectedSku),
  );

  function choose(size: Size) {
    if (size.status === "sold_out") {
      setMessage(`${size.label} is sold out.`);
      return;
    }
    setSelectedSku(size.sku);
    setMessage(
      size.status === "low_stock"
        ? `Only ${size.quantity} left in ${size.label}.`
        : `${size.label} selected.`,
    );
  }

  function onKeyDown(e: React.KeyboardEvent, i: number) {
    const step =
      e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : e.key === "ArrowDown" ? 4 : e.key === "ArrowUp" ? -4 : 0;
    if (!step) return;
    e.preventDefault();
    const next = i + step;
    if (next >= 0 && next < sizes.length) buttonRefs.current[next]?.focus();
  }

  function addToBag() {
    if (!selected) {
      setMessage("Choose a size first.");
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      sectionRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "start" });
      return;
    }
    const result = bag.add({
      sku: selected.sku,
      label: selected.label,
      maxQuantity: selected.quantity,
    });
    const text =
      result === "added"
        ? `Added ${selected.label} to your bag.`
        : `Your bag already has all ${selected.quantity} left in ${selected.label}.`;
    setMessage(text);
    setToast({ id: Date.now(), text });
  }

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => setToast(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  return (
    <>
      <section ref={sectionRef} aria-labelledby="size-heading">
        <h2
          id="size-heading"
          className="flex h-heading items-end px-gutter pb-0 text-body font-medium"
        >
          Select size
        </h2>
        <div
          role="radiogroup"
          aria-label="Select size"
          data-testid="size-grid"
          className="grid grid-cols-4 gap-gap px-gutter pt-0"
        >
          {sizes.map((s, i) => {
            const isSelected = s.sku === selectedSku;
            const soldOut = s.status === "sold_out";
            const state = isSelected
              ? "border-ink bg-selected text-on-selected shadow-selected"
              : soldOut
                ? "border-hairline bg-soldout text-on-soldout"
                : "border-line bg-available text-ink hover:border-ink hover:bg-hover active:bg-pressed";
            return (
              <button
                key={s.sku}
                ref={(el) => {
                  buttonRefs.current[i] = el;
                }}
                type="button"
                role="radio"
                data-testid={soldOut ? "size-button-sold-out" : "size-button"}
                aria-checked={isSelected}
                aria-disabled={soldOut || undefined}
                aria-label={accessibleName(s)}
                tabIndex={i === tabStopIndex ? 0 : -1}
                onClick={() => choose(s)}
                onKeyDown={(e) => onKeyDown(e, i)}
                className={`relative flex h-control min-w-0 flex-col items-center justify-center rounded-control border text-center ${state} ${soldOut ? "line-through" : ""}`}
              >
                <span className="text-body leading-5">{s.men}</span>
                <span className="text-small leading-5">{s.women}</span>
                {s.status === "low_stock" && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 size-2 rounded-full bg-low-stock"
                  />
                )}
              </button>
            );
          })}
        </div>
        <p
          role="status"
          aria-live="polite"
          className="flex h-message items-center overflow-hidden px-gutter text-body"
        >
          {message}
        </p>
      </section>

      <div className="fixed inset-x-0 bottom-0 z-10 border-t border-hairline bg-page pb-[calc(var(--spacing-gap)+env(safe-area-inset-bottom))]">
        {toast && (
          <div
            key={toast.id}
            className="absolute inset-x-0 bottom-[calc(100%+var(--spacing-gap))] mx-auto max-w-page px-gutter"
          >
            <div className="flex items-center justify-between gap-gap rounded-2xl bg-ink py-1 pr-1 pl-gutter text-body text-on-selected shadow-lg">
              <span className="min-w-0">{toast.text}</span>
              <button
                type="button"
                onClick={() => {
                  setToast(null);
                  bag.open();
                }}
                className="h-tap shrink-0 rounded-full px-3 text-body font-medium underline hover:bg-ink-hover"
              >
                View bag
              </button>
            </div>
          </div>
        )}
        <div className="mx-auto max-w-page px-gutter pt-gap">
          <button
            type="button"
            onClick={addToBag}
            className="h-control w-full truncate rounded-full bg-ink px-gutter text-body font-medium text-on-selected hover:bg-ink-hover active:bg-ink-pressed"
          >
            {selected ? `Add to bag: ${selected.label}` : "Add to bag"}
          </button>
        </div>
      </div>
    </>
  );
}
