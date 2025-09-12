"use client";
import { useState } from "react";
import { User, Users, Plus, Calendar, Zap, Gift, MessageCircle } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function Navbar() {
  const [credits] = useState(60);

  return (
    <aside className="w-64  h-screen p-4 flex  top-5  flex-col gap-4  font-bold">
        <h1>Logo</h1>
      {/* زر إنشاء جديد */}
      <Link href="/" className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-pink-500 to-fuchsia-500 text-white font-medium py-3 rounded-lg shadow-md hover:opacity-90 transition">
        <Plus size={18} /> Create new
      </Link>

      {/* Content Publisher */}
      <Link href="/" className="w-full flex items-center justify-between bg-gray-50 py-3 px-4 rounded-lg border hover:bg-gray-200 transition">
        <span className="flex items-center gap-2">
          <Calendar size={18} />
          Content Publisher
        </span>
        <span>{">"}</span>
      </Link>

      {/* Upgrade Card */}
      <div className="p-4 rounded-lg bg-gradient-to-r  from-purple-100 to-pink-100 text-center shadow">
        <h3 className="font-semibold text-gray-800">Get more credits</h3>
        <p className="text-sm text-gray-600 mt-1">
          Get access to all features on ClipGOAT and create more viral clips
        </p>
        <button className="mt-3 w-full bg-pink-500 text-white font-medium py-2 rounded-lg hover:bg-pink-600 transition flex items-center justify-center gap-2">
          <Zap size={16} /> Upgrade Now
        </button>
      </div>

      {/* Affiliate Program */}
      <a href="/" 
      className="w-full flex items-center gap-2 bg-gray-50 py-3 px-4 rounded-lg border hover:bg-gray-200 transition"
      target="_blank" 
    rel="noopener noreferrer"
      >
        <Users size={18} /> Affiliate Program
      </a>

      {/* Join Discord */}
      <a href="/" 
      target="_blank" 
        rel="noopener noreferrer"
      className="w-full flex items-center gap-2 bg-gray-50 py-3 px-4 rounded-lg border hover:bg-gray-200 transition">
        <MessageCircle size={18} /> Join our Discord
      </a>

      {/* Footer */}
      <div className="mt-auto flex items-center justify-between bg-gray-50 p-2 rounded-lg border">
        <span className="flex items-center gap-1">
          🍪 {credits}
        </span>
        <button className="text-pink-500 font-medium hover:underline text-sm">
          Upgrade now
        </button>
        <Image
          src="/profile.jpg" // غيرها لصورة البروفايل عندك
          alt="Profile"
          width={32}
          height={32}
          className="rounded-full"
        />
      </div>
    </aside>
  );
}
