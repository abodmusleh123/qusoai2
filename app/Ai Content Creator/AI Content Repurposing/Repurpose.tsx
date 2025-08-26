// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Upload Your Video",
      description:
        'Begin by uploading your video file or pasting a YouTube link directly into an AI-powered video repurposing tool. Most platforms support all major video formats, ensuring compatibility whether youre working with raw footage, webinars, or existing social media clips..',
    },
    {
      number: "2",
      title: "Automatically Extract High-Impact Clips",
      description:
        "The AI scans your video to identify high-engagement moments, such as emotional peaks, key takeaways, or visually dynamic scenes. It then generates short clips with viral potential, ranked by metrics like audience retention or watch time. For deeper customization, use built-in AI tools to brainstorm ideas or expand your video into multiple formats like tutorials, teasers, or quote snippets.",
    },
    {
      number: "3",
      title: "Customize in the Editor",
      description:
        "Polish your clips using the platform's editor. Add branded elements like subtitles, logos, text overlays, or animated graphics to align with your visual identity. The interface is designed for simplicity, allowing users of all skill levels to create professional-looking content optimized for platforms like Instagram, TikTok, or LinkedIn.",
    },
    {
      number: "4",
      title: "Schedule and Distribute",
      description:
        "Export your clips in platform-specific resolutions (e.g., 9:16 for Reels, 1:1 for Instagram) and use built-in scheduling tools to automate publishing. Set dates and times based on audience activity patterns to maximize reach, and manage your entire content calendar in one place for consistent cross-platform sharing.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
       How to Repurpose Video Content 
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">Quickly</p>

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


