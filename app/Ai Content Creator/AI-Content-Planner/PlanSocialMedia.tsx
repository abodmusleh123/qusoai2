// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Connect Your Social Media Accounts",
      description:
        'Begin by linking your Instagram, TikTok, Facebook, LinkedIn, YouTube, Pinterest or Twitter profiles to the platform. This one-time setup ensures seamless scheduling and cross-platform management.',
    },
    {
      number: "2",
      title: "Upload Your Content",
      description:
        "Import final videos directly or use the bulk upload feature for multiple posts. The platform supports all major formats, letting you centralize content before editing and scheduling.",
    },
    {
      number: "3",
      title: "Schedule and Publish",
      description:
        "Select optimal dates/times for each platform, then automate publishing. The system alerts you to conflicts and suggests high-engagement windows based on audience activity",
    },
    {
      number: "4",
      title: "Track and Optimize",
      description:
        "Once you've published your posts, you need to understand how did it perform. So check social media analytics to understand your engagement rates, follower growth, etc.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to Plan Social Media Content
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">in 4 Simple Steps</p>

      {/* Content */}
      <div className="max-w-6xl w-full grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
        
        {/* Left side - Steps */}
        <div className="space-y-6">
          {steps.map((step) => (
            <div key={step.number} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-6 h-6 rounded-full bg-gray-500 flex items-center justify-center text-sm font-bold">
                {step.number}
              </div>
              <div>
                <h2 className="font-semibold text-lg">{step.title}</h2>
                <p className="text-gray-300 text-sm">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Right side - Image */}
        <div className="flex justify-center">
          <Image
            src="/screenshot.png" // ضع الصورة في public
            alt="Video Editing"
            width={500}
            height={500}
            className="rounded-lg shadow-lg"
          />
        </div>
      </div>
    </main>
  );
}


