// Sample content for this practice page. The stock list has no specs or
// reviews, so everything here is written for the page and labelled as sample.

const specs = [
  { label: "Cushioning", value: "Full-length foam midsole with a forefoot air unit" },
  { label: "Heel-to-toe drop", value: "10 mm" },
  { label: "Stack height", value: "37 mm heel, 27 mm forefoot" },
  { label: "Weight", value: "289 g (men's US 10)" },
  { label: "Upper", value: "Engineered mesh with a padded heel collar" },
  { label: "Fit", value: "True to size. Wide feet may want half a size up." },
  { label: "Best for", value: "Daily road runs and easy long runs" },
];

const reviews = [
  {
    rating: 5,
    title: "My usual size fits",
    body: "I wear M 9 in most running shoes and M 9 felt right here. Soft enough for easy days, still bouncy on tempo runs.",
    by: "Sample reviewer, daily runner",
  },
  {
    rating: 4,
    title: "Go half up if your feet are wide",
    body: "The toe box is a little narrow for me. I went from M 10 to M 10.5 and the second pair was spot on.",
    by: "Sample reviewer, half marathon training",
  },
  {
    rating: 4,
    title: "Good all-rounder",
    body: "Covered 120 km so far with no hot spots. The heel collar is comfortable, and the outsole shows little wear.",
    by: "Sample reviewer, weekend runner",
  },
];

const average = reviews.reduce((n, r) => n + r.rating, 0) / reviews.length;

function Stars({ rating }: { rating: number }) {
  return (
    <span role="img" aria-label={`${rating} out of 5 stars`} className="text-ink">
      {"★".repeat(Math.round(rating))}
      <span className="text-hairline">{"★".repeat(5 - Math.round(rating))}</span>
    </span>
  );
}

function SampleNote({ children }: { children: React.ReactNode }) {
  return <p className="pb-3 text-small text-muted">{children}</p>;
}

export const reviewCount = reviews.length;

export function TechDetails() {
  return (
    <div className="px-gutter pb-gutter">
      <SampleNote>Sample specs written for this practice page.</SampleNote>
      <dl className="divide-y divide-hairline">
        {specs.map((s) => (
          <div key={s.label} className="py-2">
            <dt className="text-small text-muted">{s.label}</dt>
            <dd className="text-body">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export function Reviews() {
  return (
    <div className="px-gutter pb-gutter">
      <SampleNote>Sample reviews written for this practice page, not from real customers.</SampleNote>
      <p className="flex items-center gap-gap pb-3 text-body">
        <Stars rating={average} />
        <span className="font-medium">{average.toFixed(1)} out of 5</span>
        <span className="text-muted">({reviews.length} sample reviews)</span>
      </p>
      <ul className="divide-y divide-hairline border-t border-hairline">
        {reviews.map((r) => (
          <li key={r.title} className="py-3">
            <Stars rating={r.rating} />
            <p className="pt-1 text-body font-medium">{r.title}</p>
            <p className="text-body">{r.body}</p>
            <p className="pt-1 text-small text-muted">{r.by}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
