// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Access Your AI Social Media Manager Dashboard",
      description:
        'To start using an AI Social Media Manager, first navigate to the dashboard of your chosen platform. This is typically where you will find all the tools and features necessary to manage your social media activities efficiently. Look for sections dedicated to social media management, often labeled clearly to guide you.',
    },
    {
      number: "2",
      title: "Choose the AI Content Planning Feature",
      description:
        "Explore the AI content planning tool within the platform. This feature allows you to schedule your posts by selecting specific dates and times. By clicking on the desired date, you can begin planning your social media content, ensuring consistent engagement with your audience.",
    },
    {
      number: "3",
      title: "Input and Customize Your Post Details",
      description:
        "Add the necessary details for your social media posts, including content text, images, or videos. Use the platform's interface to select the social media channels where you want your content to appear. This step is crucial for tailoring your message to different audiences across various platforms.",
    },
    {
      number: "4",
      title: "Schedule and Monitor Your Social Media Posts",
      description:
        "Once you have finalized your post details, use the scheduling function to set your content live at your chosen time. After scheduling, you can track and analyze the performance of your posts through the analytics tools provided by the platform. This helps in understanding audience engagement and optimizing future content strategies.",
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


