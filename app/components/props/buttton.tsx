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
      <button className="bg-[#0D9488] p-3 flex items-center rounded-3xl text-white hover:bg-[#0b7c6f] transition">
        <span>{title}</span>
        <span className="text-2xl ml-3">
          <GoArrowRight />
        </span>
      </button>
    </Link>
  );
}
