import React from 'react'

const boxes = [
  {
    title: "%200",
    subtitle: "Faster video creation.",
    desc: '"quso.ai has sped up our clip selection and creation process."'
  },
  {
    title: "%200",
    subtitle: "Faster video creation.",
    desc: '"quso.ai has sped up our clip selection and creation process."'
  },
  {
    title: "%200",
    subtitle: "Faster video creation.",
    desc: '"quso.ai has sped up our clip selection and creation process."'
  }
];

function BridgePictures() {
  return (
    <div className='relative bg-[#E9E1FF] h-72 mt-10 rounded-lg flex items-center justify-start overflow-hidden border-8 border-white shadow-xl/20'>
      
      <div className="pointer-events-none absolute top-0 right-0 h-full w-32"
        style={{
          background: "linear-gradient(to left, #E9E1FF 80%, transparent 100%)"
        }}
      />
      
      <div className="pointer-events-none absolute top-0 left-0 h-full w-32"
        style={{
          background: "linear-gradient(to right, #E9E1FF 80%, transparent 100%)"
        }}
      />
      <div
        className='flex gap-6 animate-moveBridge'
        style={{ minWidth: '100%', position: 'absolute', right: 0 }}
      >
        {boxes.map((box, idx) => (
          <div key={idx} className="bg-white rounded-lg shadow-md px-6 py-4 text-lg font-bold border border-fuchsia-300">
            <div className='flex flex-col items-center justify-center'>
              <p className='text-3xl'>{box.title}</p>
              <p>{box.subtitle}</p>
              <p>{box.desc}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default BridgePictures