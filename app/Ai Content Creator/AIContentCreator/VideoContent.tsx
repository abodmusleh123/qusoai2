// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Start a New Project",
      description:
        'Launch the video editing tool and select "New Project" to set up your workspace. This initial step organizes your assets and prepares your timeline for editing.',
    },
    {
      number: "2",
      title: "Generate or Import Your Content",
      description:
        "Choose between generating AI-generated video clips or uploading your own footage. Browse templates, stock libraries, or record new content to build your storyboard.",
    },
    {
      number: "3",
      title: "Edit Your Video",
      description:
        "Refine your project in the built-in editor. Overlay text, captions, and logos for branding, adjust transitions and effects for polish, and trim clips to perfect pacing. Sync with music or voiceovers to elevate engagement.",
    },
    {
      number: "4",
      title: "Export and Schedule for Social Media",
      description:
        "Once finalized, export your video in platform-friendly formats for TikTok, Reels, or YouTube Shorts. Use the scheduling tool to automate posting at peak times, adjust deadlines as needed, and maximize reach without manual effort.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to Create Video Content in 4 Simple Steps
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">Simple Steps</p>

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


