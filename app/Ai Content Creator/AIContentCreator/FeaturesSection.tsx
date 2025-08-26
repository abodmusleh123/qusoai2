// components/FeaturesSection.js
import Image from "next/image";

const features = [
  {
    title: "AI Content Planner",
    description:
      "Still juggling 5 platforms like it’s 2015? quso.ai’s AI Content Planner lets you organize, schedule, and crush your social game—all from one dashboard.",
    img: "/images/ai-content-planner.png",
  },
  {
    title: "AI Influencer",
    description:
      "quso.ai’s AI Influencer lets you craft pro-level videos with lifelike 80+ avatars, custom scripts, and zero hassle.",
    img: "/images/ai-influencer.png",
  },
  {
    title: "Alex Hormozi Captions",
    description:
      "Match your brand's aesthetic to Hormozi's style with quso.ai in a few clicks.",
    img: "/images/alex-hormozi-captions.png",
  },
  {
    title: "Automatic Video Chapters",
    description: "Generate automatic video chapters with quso.ai.",
    img: "/images/automatic-video-chapters.png",
  },
  {
    title: "Intelliclips",
    description:
      "Why waste time editing when Intelliclips can do it for you? Pull out the best moments, tag them, and create scroll-stopping highlights in seconds.",
    img: "/images/intelliclips.png",
  },
  {
    title: "AI Clips Generator",
    description:
      "Long videos collecting dust? Not anymore. quso.ai finds the gold, clips it, brands it, and resizes it for every platform—faster than you can say 'viral'.",
    img: "/images/ai-clips-generator.png",
  },
];

export default function FeaturesSection() {
  return (
    <section className="py-12">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold">Check Out More Features</h2>
        <p className="text-gray-500">
          Explore other wonderful capabilities of our AI social media autopilot.
        </p>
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
