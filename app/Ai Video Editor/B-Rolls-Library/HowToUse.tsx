// app/page.js
import Image from "next/image";

export default function VideoUsing() {
  const steps = [
    {
      number: "1",
      title: "Explore and Select B-Rolls",
      description:
        'Begin by exploring an extensive collection of B-Rolls, which you can find in a dedicated media section within your video editing software. Browse through a variety of images and video clips to find those that best complement your projects theme and enhance your storytelling. Understanding how to use B Rolls for your video starts with selecting media that aligns with your contents tone and message',
    },
    {
      number: "2",
      title: "Incorporate Chosen Media",
      description:
        " After selecting the appropriate B-Rolls, incorporate them into your video project by deciding whether to utilize images or video clips, depending on your narrative needs. This crucial choice impacts how to use B Rolls for your video effectively, ensuring the media aligns seamlessly with your project's goals and enhances viewer engagement.",
    },
    {
      number: "3",
      title: "Position and Adjust B-Rolls",
      description:
        "With your B-Rolls chosen, position them on your video timeline where they will most effectively support the main content. Use drag-and-drop functionality to place the media precisely, and adjust its size and duration to ensure it integrates smoothly with the primary footage. Mastering how to use B Rolls for your video involves fine-tuning these elements for a cohesive visual presentation.",
    },
    {
      number: "4",
      title: "Review and Refine Your Video",
      description:
        "Conclude by reviewing your video to ensure the B-Rolls enhance rather than distract from the main content. Use the preview feature in your editing software to watch the video in its entirety, checking for smooth transitions and cohesive storytelling. This final review step is essential in understanding how to use B Rolls for your video, guaranteeing that your additions contribute positively to the overall viewer experience.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
        How to use B Rolls for your video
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


