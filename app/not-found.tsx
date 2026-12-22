import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-site py-16">
      <h1 className="font-display text-4xl font-bold">Page not found</h1>
      <p className="mt-3 text-slate-600">
        That URL is not part of the Brownsville Forklift Rental site.
      </p>
      <Link href="/" className="btn-amber mt-6">
        Return home
      </Link>
    </div>
  );
}
