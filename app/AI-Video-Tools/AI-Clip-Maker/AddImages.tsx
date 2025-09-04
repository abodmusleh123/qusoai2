// app/page.js
import Image from "next/image";

export default function VideoContent() {
  const steps = [
    {
      number: "1",
      title: "Import Your Video",
      description:
        'Drag & drop any MP4, MOV, or MKV file—or paste a YouTube link—to load your video into the quso.ai editor instantly.',
    },
    {
      number: "2",
      title: "Upload Your Image",
      description:
        "Click “Add Image”, then select a PNG/JPG/GIF files.",
    },
    {
      number: "3",
      title: "Position & Style Your Overlay",
      description:
        " Drag the image onto the canvas and resize as needed, and set in/out timestamps.",
    },
    {
      number: "4",
      title: "Export or Share",
      description:
        "Render your video with the embedded images. Or publish directly to social platforms or save for later—all without leaving quso.ai.",
    },
  ];

  return (
    <main className="bg-[#1E1E1C] text-white min-h-screen px-6 py-12 flex flex-col items-center">
      
      {/* Title */}
      <h1 className="text-4xl font-bold text-center leading-snug ">
       How to Repurpose Video Content 
      </h1>
      <p className="mb-12 font-bold text-4xl text-center leading-snug">Quickly</p>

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


