// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Identify the Ideal AI Persona",
      description:
        'Begin by selecting an AI persona that aligns with your brands message and audience. Consider the personas characteristics and how well they resonate with your target demographic, ensuring an authentic connection that enhances engagement.',
    },
    {
      number: "2",
      title: "Craft an Engaging Script",
      description:
        "Develop a compelling script that captures the essence of your message. You can utilize AI tools to generate a script or upload your own. Tailor the content to suit your AI persona, ensuring it is clear, concise, and resonates with your audience to effectively communicate your brand story.",
    },
    {
      number: "3",
      title: "Refine and Enhance the Video",
      description:
        "Once your video is generated, meticulously review it to ensure quality and alignment with your brand objectives. Make any necessary adjustments to the visuals or audio to optimize viewer experience and maintain consistency with your brand's voice.",
    },
    {
      number: "4",
      title: "Distribute Your AI Influencer Content",
      description:
        "Strategically share your finalized video across appropriate platforms to maximize reach and engagement. Consider timing and audience preferences to optimize the impact of your AI influencer content, ensuring it reaches the intended audience effectively.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to create AI Influencer videos
      </h1>
      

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


