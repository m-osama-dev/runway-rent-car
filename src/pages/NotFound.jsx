import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="max-w-2xl mx-auto px-5 lg:px-8 py-28 text-center">
      <p className="font-mono text-gold text-sm mb-3">404</p>
      <h1 className="font-display font-bold text-3xl text-ink mb-4">Wrong turn.</h1>
      <p className="text-slate mb-8">The page you're looking for doesn't exist, or has moved.</p>
      <Link
        to="/"
        className="inline-block bg-runway hover:bg-runway-dark text-white font-semibold px-6 py-3 rounded-full transition-colors"
      >
        Back to Home
      </Link>
    </section>
  );
}
