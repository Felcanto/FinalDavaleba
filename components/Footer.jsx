import Brand from "./Brand";
import NavLinks from "./NavLinks";

export default function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="shell flex flex-col items-center justify-between gap-5 py-8 md:flex-row">
        <Brand />
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-5 text-sm text-muted sm:gap-8">
          <NavLinks />
        </nav>
        <small className="text-sm text-slate-400">© {new Date().getFullYear()} TechVault</small>
      </div>
    </footer>
  );
}
