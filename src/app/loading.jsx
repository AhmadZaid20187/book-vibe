export default function Loading() {
  return (
    <section
      role="status"
      aria-live="polite"
      className="flex min-h-[60vh] flex-col items-center justify-center gap-6"
    >
      {/* Spinner */}
      <div className="relative h-16 w-16">
        <div className="absolute inset-0 rounded-full border-4 border-soft" />
        <div className="absolute inset-0 animate-spin rounded-full border-4 border-transparent border-t-primary" />
      </div>

      <div className="text-center">
        <p className="font-heading text-2xl font-bold text-dark">Book Vibe</p>
        <p className="mt-1 text-dark/60">Turning the pages...</p>
      </div>
    </section>
  );
}
