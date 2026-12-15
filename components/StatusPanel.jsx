export default function StatusPanel({ icon: Icon, title, message, children }) {
  return (
    <div className="shell py-14 md:py-20">
      <section
        aria-labelledby="status-title"
        className="panel feature relative flex flex-col items-center overflow-hidden px-6 py-16 text-center md:py-24"
      >
        <div className="icon-box size-16 rounded-2xl text-indigo-300">
          <Icon size={30} strokeWidth={1.6} aria-hidden="true" />
        </div>
        <h1 id="status-title" className="mt-6 text-3xl font-bold tracking-tight text-balance sm:text-4xl">
          {title}
        </h1>
        <p className="mt-3 max-w-md leading-relaxed text-pretty text-muted">{message}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">{children}</div>
      </section>
    </div>
  );
}
