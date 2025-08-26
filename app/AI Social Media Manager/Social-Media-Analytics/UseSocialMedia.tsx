// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Log in to the App & Connect Social Media Accounts",
      description:
        'Sign in to the platform and link your social media accounts (Instagram, TikTok, Facebook, LinkedIn, YouTube, Twitter, etc.) for tracking and analytics. This setup ensures seamless access to performance insights.',
    },
    {
      number: "2",
      title: "Navigate to the Dashboard",
      description:
        "After logging in, you’ll see a dashboard with a menu on the left side. Locate the AI Analytics section under Social Media to access your performance metrics.",
    },
    {
      number: "3",
      title: "View Your Social Media Overview & Scoreh",
      description:
        "Click on AI Analytics to see an overview of your connected accounts, including key performance data and your personalized Social Score.",
    },
    {
      number: "4",
      title: "Analyze, Tweak & Optimize Your Strategy",
      description:
        "Use the insights from AI Analytics to refine your content strategy, adjust posting schedules, and enhance engagement for better social media results.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to use Social Media Analytics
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


