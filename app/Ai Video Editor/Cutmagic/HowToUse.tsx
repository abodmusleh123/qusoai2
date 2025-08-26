// app/page.js
import Image from "next/image";

export default function VideoUsing() {
  const steps = [
    {
      number: "1",
      title: "Access Your Project Dashboard",
      description:
        'Begin by logging into your video editing platform. Navigate to the project dashboard where all your video projects are listed. Select the specific project you are working on to initiate the auto scene detection process.',
    },
    {
      number: "2",
      title: "Activate Auto Scene Detection Feature",
      description:
        " Locate the feature settings within your video editing software and enable the auto scene detection functionality. This will allow the software to automatically recognize and mark scene transitions on your video timeline, indicated by markers or symbols.",
    },
    {
      number: "3",
      title: "Modify and Fine-Tune Scene Transitions",
      description:
        "Review the detected scenes and make any necessary adjustments. You can customize transitions by splitting scenes or manually adding missed cuts. This step ensures that all scene changes are accurately reflected on the timeline for precise editing.",
    },
    {
      number: "4",
      title: "Finalize and Export Your Video",
      description:
        "Once satisfied with the scene detections and edits, proceed to render the video. The output will visually represent detected scenes and any added customizations. Choose your preferred export settings and confirm to download the finalized video.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to Use CutMagic for Auto
      </h1>
      <p className="flex justify-center">Scene Detection</p>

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


