// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Access Your Social Media Management Tool",
      description:
        'Begin by accessing your preferred social media management tool. Navigating to the main dashboard will allow you to utilize features that aid in planning and scheduling your social media posts efficiently',
    },
    {
      number: "2",
      title: "Select Your Desired Posting Date",
      description:
        "Choose the specific date for your post to go live by using the calendar feature within your tool. This step is crucial in maintaining an organized content schedule and ensuring consistent engagement with your audience.",
    },
    {
      number: "3",
      title: "Leverage AI for Crafting Captions",
      description:
        "Provide context to your AI assistant by inputting a brief description or key points. Use the AI feature to generate compelling captions that align with your brand’s voice, enhancing the effectiveness of your social media strategy.",
    },
    {
      number: "4",
      title: "Finalize and Schedule Your Post",
      description:
        "Review the AI-generated content to ensure it meets your standards. Once satisfied, proceed to schedule the post. This action will queue your content, readying it for publication on the predetermined date, thereby streamlining your social media management.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to schedule your social
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">media posts</p>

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


