"use client";

export default function Error({ retry }) {
  return (
    <div className="container-page section space-y-5 text-center">
      <h1 className="text-4xl">Something went wrong</h1>
      <p className="text-muted">Please try again.</p>
      <button type="button" onClick={() => retry()} className="btn btn-primary">
        Try again
      </button>
    </div>
  );
}
