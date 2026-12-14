"use client";

import { useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import NavLinks from "./NavLinks";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const toggle = useRef(null);
  const closeMenu = () => setOpen(false);

  return (
    <header
      className="relative z-10 border-b border-line bg-vault/90 backdrop-blur-xl"
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) closeMenu();
      }}
      onKeyDown={(event) => {
        if (open && event.key === "Escape") {
          closeMenu();
          toggle.current.focus();
        }
      }}
    >
      <div className="shell flex h-17 items-center justify-between md:h-20">
        <Brand onClick={closeMenu} />
        <button
          ref={toggle}
          type="button"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="primary-nav"
          onClick={() => setOpen(!open)}
          className="grid size-11 cursor-pointer place-items-center rounded-xl border border-white/15 bg-white/5 md:hidden"
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>
        <nav
          id="primary-nav"
          aria-label="Main"
          className={`primary-nav ${open ? "flex" : "hidden"} md:flex`}
        >
          <NavLinks pathname={pathname} onNavigate={closeMenu} />
        </nav>
      </div>
    </header>
  );
}
