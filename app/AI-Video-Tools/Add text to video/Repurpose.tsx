import React from 'react'



const features = [
  {
    id: 1,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M10 16.5l6-4.5-6-4.5v9zM21 7v10c0 1.103-.897 2-2 2H5c-1.103 0-2-.897-2-2V7c0-1.103.897-2 2-2h14c1.103 0 2 .897 2 2z"/>
      </svg>
    ),
    title: "Add Text to Video No Watermark",
    description: `quso.ai's premium plans allows you to add text to videos without any watermarks, ensuring your content looks professional and clean. This is essential for maintaining a polished appearance and brand consistency across all your video content.`,
  },
  {
    id: 2,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M5 3h14v2H5V3zm0 14h14v2H5v-2zM5 10h14v2H5v-2z"/>
      </svg>
    ),
    title: "Extensive Customization Options",
    description: `quso.ai offers a wide range of text customization options. Tailor the font, size, color, and style to perfectly match your video's aesthetic. With a diverse selection of fonts and colors, you can create visually appealing text that complements your video's theme and enhances the overall viewing experience.
`,
  },
  {
    id: 3,
    icon: (
      <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-black" fill="currentColor" viewBox="0 0 24 24">
        <path d="M6 4h12v16H6V4zm2 4h8v2H8V8zm0 4h8v2H8v-2z"/>
      </svg>
    ),
    title: "Brand Consistency",
    description: `Maintain brand consistency by using quso.ai to add text that aligns with your brand’s style. Experiment with different text styles to find the perfect fit, ensuring that your text not only conveys the intended message but also enhances the viewer's experience.`,
  },
];

export default function OurAi() {
  return (
    <section className="w-full  px-6 text-center">
      <div className='w-[80%]'>

      </div>
      <h2 className="text-5xl font-bold  max-w-3xl mx-auto">
        Why use quso.ai for adding text to videos?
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