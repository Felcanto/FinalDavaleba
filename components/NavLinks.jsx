import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Catalog" },
  { href: "/manage", label: "Manage" },
  { href: "/about", label: "About" },
];

export default function NavLinks({ pathname, onNavigate }) {
  return links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={pathname === href ? "page" : undefined}
      onClick={onNavigate}
      className="transition-colors hover:text-white"
    >
      {label}
    </Link>
  ));
}
