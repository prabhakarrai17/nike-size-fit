import stock from "../../data/pegasus-43-stock.json";
import { Gallery, type Photo } from "./gallery";
import { BagButton, BagProvider } from "./bag";
import { BackButton } from "./header-buttons";
import { Reviews, reviewCount, TechDetails } from "./sample-content";
import { SizePicker, type Size } from "./size-picker";

type StockRow = (typeof stock)[number];

const photos: Photo[] = [
  { src: "/pegasus-43-side.svg", alt: "Pegasus 43 running shoe, side view" },
  { src: "/pegasus-43-heel.svg", alt: "Pegasus 43 running shoe, other side in light colours" },
  { src: "/pegasus-43-sole.svg", alt: "Pegasus 43 running shoe, sole view" },
];

const rows: StockRow[] = [...stock].sort((a, b) => a.display_order - b.display_order);

const sizes: Size[] = rows.map((r) => {
  const men = `M ${r.size_us_men}`;
  const women = `W ${r.size_us_women}`;
  return {
    sku: r.sku,
    men,
    women,
    label: `${men} / ${women}`,
    status: r.stock_status as Size["status"],
    quantity: r.stock_quantity,
  };
});

const product = rows[0];
const price = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  maximumFractionDigits: 0,
}).format(product.price);

function Chevron() {
  return (
    <svg
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className="shrink-0 group-open:rotate-180"
    >
      <path d="M6 9l6 6 6-6" />
    </svg>
  );
}

function Row({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <details className="group border-t border-hairline">
      <summary className="flex h-control cursor-pointer list-none items-center justify-between px-gutter text-body font-medium">
        {title}
        <Chevron />
      </summary>
      {children}
    </details>
  );
}

export default function Home() {
  return (
    <BagProvider productName="Pegasus 43" unitPrice={product.price}>
    <div className="mx-auto min-h-dvh max-w-page pb-[calc(var(--spacing-bar)+env(safe-area-inset-bottom))]">
      <header className="grid h-header grid-cols-[var(--spacing-tap)_1fr_var(--spacing-tap)] items-center px-gutter">
        <BackButton />
        <p className="truncate text-center text-body font-medium">Stride Running</p>
        <BagButton />
      </header>

      <Gallery photos={photos} />

      <div className="h-product overflow-hidden px-gutter pt-3">
        <h1 className="truncate text-title font-medium">Pegasus 43</h1>
        <p className="truncate text-body text-muted">{product.colorway}</p>
        <p data-testid="price" className="truncate text-title font-medium">{price}</p>
      </div>

      <main>
        <SizePicker sizes={sizes} />
        <div className="border-b border-hairline">
          <Row title="Tech details">
            <TechDetails />
          </Row>
          <Row title={`Reviews (${reviewCount})`}>
            <Reviews />
          </Row>
        </div>
      </main>

      <footer className="px-gutter py-gutter text-body text-muted">
        Practice project. Not a real store.
      </footer>
    </div>
    </BagProvider>
  );
}
