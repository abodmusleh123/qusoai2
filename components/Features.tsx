// components/FeaturesGrid.jsx
import FeatureCard from "./props/FeatureCard";
import { features } from '../app/constants/Data'



export default function FeaturesGrid() {
  return (
    <div className="flex justify-center w-full">
        <div className="w-[70%]">

    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 p-6">
      {features.map((feature, index) => (
        <FeatureCard
          key={index}
          image={feature.image}
          title={feature.title}
          
          description={feature.description}
        />
      ))}
    </div>
        </div>
    </div>
  );
}
