// app/page.js
import Image from "next/image";

export default function VideoUsing() {
  const steps = [
    {
      number: "1",
      title: "Access Your Video Project Workspace",
      description:
        'Begin by logging into your chosen video editing platform. Navigate to the project dashboard where your video content is stored. Select the specific project you wish to work on to start generating custom video clips from transcripts. This workspace will allow you to manage and edit your video content effectively.',
    },
    {
      number: "2",
      title: "Select Your Clip Creation Technique",
      description:
        "Decide whether to create a clip using timestamps or directly from the transcript. For timestamp-based clips, specify the start and end times to define your custom video segment. Alternatively, for transcript-based creation, highlight the desired section of text that corresponds to the video segment you need. This flexibility enables precise control over the content you want to feature.",
    },
    {
      number: "3",
      title: "Produce the Custom Video Clip",
      description:
        "Initiate the creation process by generating the clip based on your selected method. Preview the video segment to ensure it meets your requirements. Use available platform tools to name and finalize your custom clip. The process is usually swift, allowing you to quickly move forward with your project.",
    },
    {
      number: "4",
      title: "Customize and Share Your Video",
      description:
        "Enhance your video clip by adding personalized elements such as text overlays, background music, or visual effects to increase engagement. Once satisfied, export your video in the desired format or share it directly to social media platforms like TikTok, Facebook, and YouTube. This step maximizes the reach and impact of your custom video content.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to generate custom video
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">clips from transcripts?</p>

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


