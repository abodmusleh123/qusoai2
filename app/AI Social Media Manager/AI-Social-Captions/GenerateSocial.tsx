// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Navigate to Your AI Tool",
      description:
        'Begin by accessing the interface of your chosen AI tool. This platform will serve as your central hub for generating and organizing your social media captions. Familiarize yourself with its layout to streamline the content creation process.',
    },
    {
      number: "2",
      title: "Select Content Planning Features",
      description:
        ".Look for the content planning features available within your AI tool. Choose the scheduling or planning option. This step ensures your social media captions are timely and well-organized, enhancing your overall content workflow.",
    },
    {
      number: "3",
      title: "Input Your Caption Criteria",
      description:
        "Enter relevant details about your social media post into the AI tool. Use concise prompts to guide the AI in generating tailored captions that resonate with your audience. Leveraging AI capabilities here optimizes the creativity and relevance of your captions",
    },
    {
      number: "4",
      title: "Track and Optimize",
      description:
        "Examine the AI-generated captions to ensure they meet your brand’s tone and style. Decide whether to immediately schedule the post or adjust it according to your approval process. This step is crucial for maintaining consistency and quality across your social media presence.",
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


