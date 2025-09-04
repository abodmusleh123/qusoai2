import Image from "next/image";

type FeatureCardProps = {
  image: string;
  title: string;
  description: string;
};

export default function FeatureCard({ image, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-lg transition">
      <Image 
        src={image} 
        alt={title} 
        width={400}
        height={200}
        className="w-full h-40 object-cover rounded-lg mb-4"
      />
      <h3 className="text-lg font-semibold">{title}</h3>
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
