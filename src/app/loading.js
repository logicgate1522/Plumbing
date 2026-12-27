export default function Loading() {
  return (
    <div role="status" className="container-page section flex justify-center">
      <span className="size-10 animate-spin rounded-full border-4 border-primary-line border-t-primary" />
      <span className="sr-only">Loading</span>
    </div>
  );
}
