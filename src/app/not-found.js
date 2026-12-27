import Link from "next/link";

export const metadata = { title: "Page not found", description: "The page you asked for could not be found." };

export default function NotFound() {
  return (
    <div className="container-page section space-y-5 text-center">
      <p className="eyebrow">Error 404</p>
      <h1 className="text-4xl sm:text-5xl">We could not find that page</h1>
      <p className="text-muted">It may have moved, or the address may be mistyped.</p>
      <div className="flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-primary">Back to home</Link>
        <Link href="/services" className="btn btn-outline">View services</Link>
      </div>
    </div>
  );
}
