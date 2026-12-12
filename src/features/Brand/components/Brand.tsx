import { Leaf } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Brand() {
  return (
    <Link className="brand " href="#" aria-label="AyurSetu home">
        <Image
        src={"/ayursetu-logo.png"}
        alt="logo"
        height={60}
        width={140}
        />
    </Link>
  );
}
