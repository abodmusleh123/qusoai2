// app/page.tsx
export default function Home() {
  const tools = [
    "Video To Text",
    "Ai Caption Generator",
    "Video Transcription",
    "Add text to video",
   
  ];

  return (
    <div className="flex flex-col items-center justify-center mt-12 bg-white px-4">
      <h1 className="text-3xl md:text-4xl font-semibold text-center mb-8">
        Explore more content creation tools
      </h1>

      <div className="flex flex-wrap justify-center gap-4 max-w-6xl">
        {tools.map((tool, index) => (
          <button
            key={index}
            className="px-6 py-2 border rounded-md hover:bg-gray-100 transition"
          >
            {tool}
          </button>
        ))}
      </div>
    </div>
  );
}
