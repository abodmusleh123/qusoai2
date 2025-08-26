// app/page.js
import Image from "next/image";

export default function VideoUsing() {
  const steps = [
    {
      number: "1",
      title: "Upload Your Video or Audio",
      description:
        'Start by uploading your recording to an AI-powered editing tool. Most platforms accept common formats (MP4, MOV, MP3) or even YouTube links. The system will process your content to analyze speech patterns and detect filler words like "um," "uh," or awkward pauses.',
    },
    {
      number: "2",
      title: "Enable Filler Word Removal",
      description:
        " Activate the Remove Filler Words feature (often found in audio or AI tools). The software will automatically scan and flag verbal fillers and silences. Advanced tools provide confidence scores, letting you adjust sensitivity to avoid over-cutting natural speech rhythms",
    },
    {
      number: "3",
      title: "Refine Edits Manually",
      description:
        "Review the AI’s suggestions in the editor timeline. Trim flagged sections or use smoothing tools to blend cuts seamlessly. Add B-roll, subtitles, or transitions to maintain flow if gaps occur after removing silences.",
    },
    {
      number: "4",
      title: "Export and Share",
      description:
        "Download your polished video in optimized resolutions (e.g., 1080p for YouTube, square format for Instagram). Some tools offer direct publishing to social platforms or generate shareable links for quick distribution.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to Remove Filler Words From
      </h1>
      <p className="flex justify-center">Your Video</p>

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


