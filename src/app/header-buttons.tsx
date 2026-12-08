"use client";

export function BackButton() {
  return (
    <button
      type="button"
      aria-label="Back"
      onClick={() => window.history.back()}
      className="flex size-tap items-center justify-center rounded-full hover:bg-hover active:bg-pressed"
    >
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M15 5l-7 7 7 7" />
      </svg>
    </button>
  );
}
