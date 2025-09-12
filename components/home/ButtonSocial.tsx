"use client";

import Link from "next/link";
import React, { useState } from "react";
import { BsMagic } from "react-icons/bs";
import { SiTiktok } from "react-icons/si";

export default function ButtonSocial() {
  const [active, setActive] = useState<"create" | "social">("create"); // الحالة الافتراضية

  return (
    <div className="flex justify-center text-xl w-[300px] gap-3 bg-white rounded-full p-1">
      <Link
        href="/"
        onClick={() => setActive("create")}
        className={`flex justify-center items-center gap-2 px-3 py-1 rounded-full transition
          ${active === "create" ? "bg-[#E0F2FE] border border-white" : "hover:bg-gray-100"}`}
      >
        <BsMagic /> Ai Create
      </Link>

      <Link
        href="/"
        onClick={() => setActive("social")}
        className={`flex justify-center items-center gap-2 px-3 py-1 rounded-full transition
          ${active === "social" ? "bg-[#E0F2FE] border border-white" : "hover:bg-gray-100"}`}
      >
        <SiTiktok /> Social
      </Link>
    </div>
  );
}
