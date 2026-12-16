"use client";

// TEST ONLY: shows the price a second after the page loads, as if it came from
// a slow price service, with no space saved for it. This should fail the phone
// checks, because the late price pushes the size grid down.

import { useEffect, useState } from "react";

export function LatePrice({ price }: { price: string }) {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const timer = window.setTimeout(() => setShown(true), 1000);
    return () => window.clearTimeout(timer);
  }, []);
  if (!shown) return null;
  return (
    <p data-testid="price" className="truncate text-title font-medium">
      {price}
    </p>
  );
}
