import React from 'react'



const features = [
  {
    id: 1,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 16.5l6-4.5-6-4.5v9zM21 7v10c0 1.103-.897 2-2 2H5c-1.103 0-2-.897-2-2V7c0-1.103.897-2 2-2h14c1.103 0 2 .897 2 2z"/>
      </svg>
    ),
    title: "No Watermark Distractions",
    description: `Enjoy clear, unobstructed visuals with quso.ai, which allows you to add images to your videos without any watermarks. Ensure your final product looks clean and professional. Our intuitive, drag-and-drop interface makes it effortless to add and position images within your video, saving you time and simplifying the editing process.`,
  },
  {
    id: 2,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5 3h14v2H5V3zm0 14h14v2H5v-2zM5 10h14v2H5v-2z"/>
      </svg>
    ),
    title: "Extensive Customization Options",
    description: `Tailor your images to perfectly fit your video's style and needs. With quso.ai, you can adjust the size, opacity, and rotation of each image, ensuring they complement rather than overwhelm your video content. This flexibility allows for a polished and cohesive final product.`,
  },
  {
    id: 3,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h12v16H6V4zm2 4h8v2H8V8zm0 4h8v2H8v-2z"/>
      </svg>
    ),
    title: "Add Images to Videos Anywhere",
    description: `Precisely control when and where your images appear in your video, and determine their duration on screen. Each uploaded image is assigned its own layer on the timeline, allowing for easy placement within the video frame. Whether you want the image in the center, corners, top, or bottom, quso.ai, lets you rotate, crop, and resize your photos to fit your exact needs.`,
  },
];

export default function OurAi() {
  return (
    <section className="w-full  px-6 text-center">
      <div className='w-[80%]'>

      </div>
      <h2 className="text-5xl font-bold  max-w-3xl mx-auto">
        Repurpose long-form videos into polished AI clips
      </h2>

      <div className="max-w-6xl mt-8 mx-auto grid gap-8 grid-cols-1 sm:grid-cols-2 md:grid-cols-3">
        {features.map(({ id, icon, title, description }) => (
            <div key={id} className="bg-white rounded-md p-6   ">
            <div className=" rounded-full flex items-center justify-center mb-4 text-white">
              {icon}
            </div>
            <h3 className="flex justify-center font-semibold text-lg mb-2">{title}</h3>
            <p className=" text-sm text-gray-700">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}