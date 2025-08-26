// app/page.js
import Image from "next/image";

export default function VideoUsing() {
  const steps = [
    {
      number: "1",
      title: "Upload Your Content",
      description:
        'Start by uploading the video or audio file for which you need captions. Ensure the file is in a compatible format and select the desired language for caption generation. This foundational step is crucial in how to generate captions with AI Subtitle Generator, as it sets the stage for accurate and efficient processing.',
    },
    {
      number: "2",
      title: "Leverage Automated Captioning",
      description:
        "Utilize the AI-powered tools to automatically generate subtitles. These tools typically allow customization of the text appearance, including font style, size, and color. Adjust these elements to ensure the captions are clear and visually appealing, enhancing the viewer's experience.",
    },
    {
      number: "3",
      title: "Personalize Your Captions",
      description:
        "Incorporate brand-specific elements by customizing fonts and colors to align with your brand identity. Whether using an existing brand kit or selecting from a variety of styles, this step ensures that your captions not only convey the message but also reinforce brand recognition and maintain a consistent professional appearance.",
    },
    {
      number: "4",
      title: "Export and Share Your Video",
      description:
        " Finalize the process by exporting the video with the embedded captions. Most AI Subtitle Generators allow you to download the subtitle file in various formats, such as SRT, making it easy to share your content across platforms like TikTok, Facebook, and YouTube. This step is essential in expanding your content's reach and accessibility.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to generate captions with AI
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">Subtitle Generator</p>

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


