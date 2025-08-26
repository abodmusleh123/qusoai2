// components/FeaturesSection.js
import Image from "next/image";

const features = [
  {
    title: "AI Content Creator",
    description:
      "From ideas to impactful posts in seconds - powered by AI. quso.ai (formerly vidyo.ai ) is now capable of generating content with just an idea.",
    img: "/images/ai-content-planner.png",
  },
  {
    title: "AI Social Media Manager",
    description:
      "Turn hours of social media work into minutes with quso.ai that creates, schedules and analyzes your content across every platform with the Magic of AI.",
    img: "/images/ai-influencer.png",
  },
  {
    title: "AI Video Editor",
    description:
      "The 'No-Experience-Needed' Video Editor. Convert Any Video Into Professional Content With Just One Upload",
    img: "/images/alex-hormozi-captions.png",
  },
 
];

export default function FeaturesSection() {
  return (
    <section className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">Explore more features</h2>
      </div>
      <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto px-4">
        {features.map((feature, index) => (
          <div
            key={index}
            className="bg-white rounded-xl shadow p-4 hover:shadow-lg transition"
          >
            <div className="mb-4">
              <Image
                src={feature.img}
                alt={feature.title}
                width={400}
                height={250}
                className="rounded-lg"
              />
            </div>
            <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
            <p className="text-gray-600 text-sm">{feature.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
