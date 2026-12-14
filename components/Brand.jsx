import Image from "next/image";
import Link from "next/link";

export default function Brand({ onClick }) {
  return (
    <Link href="/" className="brand inline-flex items-center font-bold tracking-[-0.035em]" onClick={onClick}>
      <Image src="/vault.svg" width={36} height={38} alt="" />
      TechVault
    </Link>
  );
}
