"use client";

import { useEffect } from "react";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Global error:", error);
  }, [error]);

  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col items-center justify-center p-6 bg-white text-center font-sans">
        <div className="max-w-md w-full p-8 rounded-2xl bg-gray-50 border border-gray-200/80 shadow-sm">
          <h2 className="text-2xl font-bold text-gray-900 mb-3">Something went wrong</h2>
          <p className="text-sm text-gray-600 mb-6 leading-relaxed">
            A critical application error occurred.
          </p>
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-[#0A70EB] text-white text-sm font-semibold hover:bg-[#005bb5] transition-colors shadow-sm"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
