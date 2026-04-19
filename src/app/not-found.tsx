import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#070b14] flex flex-col items-center justify-center text-center px-4">
      <div className="text-8xl font-extrabold text-gradient mb-4">404</div>
      <h1 className="text-2xl font-bold text-slate-200 mb-3">Page Not Found</h1>
      <p className="text-slate-400 mb-8 max-w-sm">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <Link
        href="/"
        className="px-7 py-3.5 rounded-full bg-gradient-to-r from-cyan-500 to-cyan-600 text-white font-semibold text-sm hover:shadow-[0_0_28px_rgba(6,182,212,0.4)] transition-shadow"
      >
        Back to Home
      </Link>
    </main>
  );
}
