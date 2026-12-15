export default function Loading() {
  return (
    <div role="status" className="shell py-14 md:py-20">
      <span className="sr-only">Loading TechVault…</span>
      <div aria-hidden="true" className="motion-safe:animate-pulse">
        <div className="h-3 w-36 rounded-full bg-cyan-300/20" />
        <div className="mt-6 h-10 w-3/4 max-w-lg rounded-xl bg-white/10 md:h-14" />
        <div className="mt-5 h-5 w-full max-w-xl rounded-lg bg-white/5" />
        <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-3">
          {[1, 2, 3].map((id) => (
            <div key={id} className="panel overflow-hidden">
              <div className="product-visual h-50">
                <div className="size-32 rounded-2xl bg-indigo-300/10" />
              </div>
              <div className="space-y-4 p-5">
                <div className="h-5 w-3/4 rounded-md bg-white/10" />
                <div className="h-4 rounded-md bg-white/5" />
                <div className="h-4 w-2/3 rounded-md bg-white/5" />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
