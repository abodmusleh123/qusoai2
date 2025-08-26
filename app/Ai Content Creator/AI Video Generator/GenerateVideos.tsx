// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Initiate a New Video Project",
      description:
        'Begin your journey on how to generate videos with AI Video Generator by initiating a new video project. This foundational step sets the stage for your creative process, allowing you to define the scope and objectives of your video content. Most AI video generators provide a  option, which serves as your starting point for creating dynamic video content with AI technology.',
    },
    {
      number: "2",
      title: "Select AI Video Generation Options",
      description:
        "Explore the options for how to generate videos with AI Video Generator by selecting your preferred AI video generation methods. These typically include choosing whether the AI should create a script for you or importing your pre-written script. This flexibility allows you to leverage AI's creativity while maintaining control over the video’s narrative structure, ensuring the final product aligns with your vision.",
    },
    {
      number: "3",
      title: "Customize Your Video Script",
      description:
        "Customize the script for your video by determining key elements such as video length, voiceover preferences, subtitle inclusion, and background styles. This step is crucial in how to generate videos with AI Video Generator, as it allows you to tailor the content to suit your specific needs and audience. By setting these parameters, you ensure that the AI-generated video meets your quality and stylistic expectations.",
    },
    {
      number: "4",
      title: "Produce the Final Video",
      description:
        "Finalize the process of how to generate videos with AI Video Generator by producing the final video. After reviewing and adjusting the script to your satisfaction, initiate the video generation process. This step seamlessly combines the creative input and AI-generated content, resulting in a professional-quality video that effectively communicates your intended message.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to generate videos with AI
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">Video Generator</p>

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


