import Link from "next/link";

const links = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Catalog" },
  { href: "/manage", label: "Manage" },
  { href: "/about", label: "About" },
];

function currentLink(pathname, href) {
  if (pathname === href) return "page";
  if (pathname?.startsWith(`${href}/`)) return "location";
}

export default function NavLinks({ pathname, onNavigate }) {
  return links.map(({ href, label }) => (
    <Link
      key={href}
      href={href}
      aria-current={currentLink(pathname, href)}
      onClick={onNavigate}
      className="transition-colors hover:text-white"
    >
      {label}
    </Link>
  ));
}
