// app/page.tsx
"use client";
import { FaVideo, FaCommentDots, FaMicrophone, FaFacebookF, FaPlus } from "react-icons/fa";

export default function Home() {
  return (
    <main className=" bg-green-50 flex flex-col items-center justify-center px-4 py-12">
      {/* العنوان + الوصف + الزر */}
      <div className="text-center">
        <h1 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to create engaging educational <br /> videos? We've got you covered!
        </h1>
        <p className="text-gray-700 mb-6">
          Build a dynamic educational presence by creating all types of academic videos at scale for your social media pages
        </p>
        <button className="bg-black text-white px-6 py-2 rounded-md shadow-md hover:bg-gray-800">
         Scale Your Social Media For Free
        </button>
      </div>

      {/* الصف الأول: 3 بطاقات */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
        <Card icon={<FaVideo size={24} />} title="Property Listing Video" />
        <Card icon={<FaCommentDots size={24} />} title="Client Testimonials" />
        <Card icon={<FaMicrophone size={24} />} title="Real Estate Podcasts" />
      </div>

      {/* الصف الثاني: 2 بطاقات بالنص */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-6 ">
        <Card icon={<FaFacebookF size={24} />} title="Real Estate Facebook Ads" />
        <Card icon={<FaPlus size={24} />} title="and more!" />
      </div>
    </main>
  );
}

// Component للبطاقات
function Card({ icon, title }: { icon: React.ReactNode; title: string }) {
  return (
    <div className="bg-white rounded-lg shadow-md p-6 flex flex-col items-center justify-center text-center hover:shadow-lg transition">
      <div className="text-black mb-3">{icon}</div>
      <p className="font-semibold text-gray-800">{title}</p>
    </div>
  );
}
