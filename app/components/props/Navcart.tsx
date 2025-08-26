import Link from 'next/link';

import React, { ReactNode } from 'react';

type NavcartProps = {
  icon: ReactNode;
  label: string;
  href?: string;
  isActive?: boolean;
};

function Navcart({ icon, label, href = "", isActive = false }: NavcartProps) {
  return (
    <div className='flex items-center gap-2 w-[80%] mt-10'>
      <Link href={href}>
        <h1
          className={`flex items-center justify-center w-max px-5 hover:bg-[rgba(244,114,182,0.2)] rounded-lg duration-300 border border-fuchsia-500 ${
            isActive ? "bg-fuchsia-100 border-fuchsia-700" : ""
          }`}
        >
          {icon}
          {label}
        </h1>
      </Link>
    </div>
  );
}
export default Navcart