export default function PageHeader({ eyebrow, title, accent, children }) {
  return (
    <header className="mb-10 md:mb-14">
      <p className="eyebrow">{eyebrow}</p>
      <h1 className="mt-5 text-4xl leading-tight font-bold tracking-[-0.04em] sm:text-5xl md:text-6xl">
        {title} <span className="gradient-text">{accent}</span>
      </h1>
      <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">{children}</p>
    </header>
  );
}
