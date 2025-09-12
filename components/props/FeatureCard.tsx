import Image from "next/image";
import Link from "next/link";

type FeatureCardProps = {
  image: string;
  title: string;
  description: string;
  link: string; // 🔥 الرابط إلزامي
};

export default function FeatureCard({ image, title, description, link }: FeatureCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md hover:shadow-xl transition overflow-hidden">
      {/* الصورة */}
      <Image
        src={image}
        alt={title}
        width={400}
        height={200}
        className="w-full h-40 object-cover"
      />

      {/* النصوص */}
      <div className="p-4 ">
  {link ? (
    <Link href={link}>
      <h3 className="text-lg hover:bg-black font-semibold cursor-pointer hover:opacity-80 transition">
        {title}
      </h3>
    </Link>
  ) : (
    <h3 className="text-lg font-semibold">{title}</h3>
  )}
  <p className="text-gray-600 text-sm mt-1">{description}</p>
</div>
    </div>
  );
}
