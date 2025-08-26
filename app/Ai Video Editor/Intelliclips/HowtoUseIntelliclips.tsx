// app/page.js
import Image from "next/image";

export default function VideoUsing() {
  const steps = [
    {
      number: "1",
      title: "Upload Your Video",
      description:
        'Begin by uploading the video content you wish to enhance with auto highlights. Ensure that your file size aligns with the platforms guidelines, which typically allow uploads of varying sizes depending on user tier. Choose the appropriate language for captioning to ensure accurate transcription.',
    },
    {
      number: "2",
      title: "Evaluate Automatically Generated Highlights",
      description:
        "Once the upload is complete, evaluate the auto-generated highlights provided by the platform. These clips are designed to capture key moments from your video, offering a foundational view that you can refine further.",
    },
    {
      number: "3",
      title: "Customize Your Video Highlights",
      description:
        "Enhance the auto highlights by customizing them to fit your specific needs. Add text overlays, images, background music, or animated captions to create a more engaging and personalized viewing experience. This step allows you to tailor the content to better engage your audience",
    },
    {
      number: "4",
      title: "Export or Share Your Finalized Video",
      description:
        " After customization, proceed to export your video in your preferred format, such as MP4. Alternatively, share directly to popular social media platforms like TikTok, Facebook, Instagram, LinkedIn, Twitter, and YouTube Shorts, ensuring your content reaches your intended audience effectively.",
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


