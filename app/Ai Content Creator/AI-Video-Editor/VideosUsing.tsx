// app/page.js
import Image from "next/image";

export default function VideoUsing() {
  const steps = [
    {
      number: "1",
      title: "Import Your Video Files",
      description:
        'Begin by uploading your video files to the AI Video Editor. This can be done using various file formats or by providing a URL link. This step is crucial as it lays the foundation for how to edit videos using AI Video Editor effectively across different platforms like Pinterest, Facebook, and TikTok.',
    },
    {
      number: "2",
      title: "Customize Editing Preferences",
      description:
        "Set your editing preferences to tailor the video for specific social media channels. This involves choosing appropriate formats and templates that align with your content goals. Customizing these options ensures that your video is optimized for the best user engagement on platforms like Instagram Reels and LinkedIn.",
    },
    {
      number: "3",
      title: "Leverage AI-Powered Tools",
      description:
        " Utilize the AI capabilities of the Video Editor to automatically enhance your video. This includes selecting key moments, editing scenes, and adding captions. Additionally, you can personalize the video by tweaking colors, fonts, and subtitles to align with your brand identity. This step is central to understanding how to edit videos using AI Video Editor efficiently.",
    },
    {
      number: "4",
      title: "Finalize and Share Your Creation",
      description:
        "Once editing is complete, preview the final video to ensure it meets your expectations. Download the video or use the editor's built-in features to schedule and share directly on social media platforms. This step is vital for maximizing reach and ensuring your content is presented at optimal times for audience engagement.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to generate social media
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">captions with AI</p>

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


