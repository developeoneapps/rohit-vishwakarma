import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 bg-white text-center font-sans">
      <div className="max-w-md w-full p-8 rounded-2xl bg-gray-50 border border-gray-200/80 shadow-sm">
        <span className="text-5xl font-extrabold text-primary font-heading">404</span>
        <h2 className="text-xl font-bold text-ink mt-3 mb-2">Page Not Found</h2>
        <p className="text-sm text-muted mb-6 leading-relaxed">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-flex items-center justify-center px-6 py-2.5 rounded-lg bg-primary text-white text-sm font-semibold hover:bg-primary-hover transition-colors shadow-xs"
        >
          Return Home
        </Link>
      </div>
    </div>
  );
}
