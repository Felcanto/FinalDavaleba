export default function Placeholder({ icon: Icon, title, children }) {
  return (
    <section aria-labelledby="placeholder-title" className="panel flex flex-col items-center px-6 py-16 text-center md:py-24">
      <div className="icon-box size-16 rounded-2xl text-indigo-300">
        <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
      </div>
      <h2 id="placeholder-title" className="mt-6 text-2xl font-semibold tracking-tight text-balance">{title}</h2>
      <p className="mt-3 max-w-md leading-relaxed text-pretty text-muted">{children}</p>
    </section>
  );
}
