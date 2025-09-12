// components/Button.tsx
import Link from "next/link";
import { GoArrowRight } from "react-icons/go";

type ButtonProps = {
  title: string;
  href: string;
};

export default function Button({ title, href }: ButtonProps) {
  return (
    <Link href={href}>
      <button className="bg-gradient-to-r from-[#00BFA5] to-[#4DD0E1] p-3 flex items-center rounded-3xl text-white hover:from-[#0b7c6f] hover:to-[#42b3c2] transition">
        <span>{title}</span>
        <span className="text-2xl ml-3">
          <GoArrowRight />
        </span>
      </button>
    </Link>
  );
}
