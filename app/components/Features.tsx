// components/FeaturesGrid.jsx
import FeatureCard from "./props/FeatureCard";

const features = [
  {
    image: "/cart.webp",
    title: "AI Auto Reframing",
    description: "Never manually crop again, let ClipGOAT do the work for you",
  },
  {
    image: "/cart.webp",
    title: "Auto Generated Captions",
    description: "The best looking captions for your videos, generated automatically",
  },
  {
    image: "/cart.webp",
    title: "AI Clipping",
    description: "Unlock Unlimited Creativity with ClipGOAT Processing Minutes",
  },
  {
    image: "/cart.webp",
    title: "AI Generated Hashtags",
    description: "Unlock Unlimited Creativity with ClipGOAT Processing Minutes",
  },
  {
    image: "/cart.webp",
    title: "AI Generated Hook",
    description: "Our AI will help you create the perfect hook for your video",
  },
  {
    image: "/cart.webp",
    title: "AI Generated Title",
    description: "Grab your viewers' attention with ClipGOAT's AI Generated Title",
  },
];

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
