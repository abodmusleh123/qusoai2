// components/FeatureCard.tsx
type FeatureCardProps = {
  title2: string;
  title: string;
  description: string;
};

export default function FeatureCard({ title2, title, description }: FeatureCardProps) {
  return (
    <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition flex flex-col items-center text-center">
      {/* الرقم داخل دائرة وردية */}
      <div className="w-12 h-12 flex items-center justify-center rounded-full bg-[#91f0e3] text-white font-bold text-lg mb-4">
        {title2}
      </div>

      {/* العنوان */}
      <h3 className="text-lg font-semibold mb-2">{title}</h3>

      {/* الوصف */}
      <p className="text-gray-600 text-sm">{description}</p>
    </div>
  );
}
