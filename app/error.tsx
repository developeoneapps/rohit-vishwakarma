"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("App error:", error);
  }, [error]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white text-center font-sans">
      <div className="max-w-md w-full p-8 rounded-2xl bg-gray-50 border border-gray-200/80 shadow-sm">
        <h2 className="text-2xl font-bold text-ink mb-3">Something went wrong</h2>
        <p className="text-sm text-muted mb-6 leading-relaxed">
          An unexpected error occurred while loading this page.
        </p>
        <button
          onClick={() => reset()}
          className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors shadow-xs"
        >
          Try again
        </button>
      </div>
    </div>
  );
}
