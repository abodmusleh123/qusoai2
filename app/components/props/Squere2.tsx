import React from 'react'

const shortcuts = [
  {
    title: "AI Clips Generator",
    desc: "Make short clips from long videos.",
    content: "[Input Example]",
    
  },
  {
    title: "AI Content Repurposing",
    desc: "Create 2x more content with just a prompt.",
    content: "Hi, I’m Viddy. Your personal AI writer",
    
  },
  {
    title: "AI Influencer",
    desc: "Create viral videos with 80+ AI avatars – no camera, crew, or complex setups needed.",
    content: "[Avatar Example]",
   
  },
  {
    title: "AI Influencer",
    desc: "Create viral videos with 80+ AI avatars – no camera, crew, or complex setups needed.",
    content: "[Avatar Example]",
   
  },
  {
    title: "AI Influencer",
    desc: "Create viral videos with 80+ AI avatars – no camera, crew, or complex setups needed.",
    content: "[Avatar Example]",
   
  },
  {
    title: "AI Video Generator",
    desc: "Bring your best idea to life with AI video generator.",
    content: (
      <div>
        <div>Preferred clip length</div>
        <div>Video/scene style</div>
        <div>Background Style</div>
      </div>
    ),
    buttons: []
  }
];
function Squere2() {

  return (
    <section className=' mt-6'>
      <div className=''>
        <div className='grid grid-cols-1 md:grid-cols-3 gap-6'>
          {shortcuts.map((item, idx) => (
            <div key={idx} className='bg-[#F3E8FF] rounded-xl p-6 shadow-md'>
              <h2 className='font-bold text-lg mb-2'>{item.title}</h2>
              <p className='mb-4 text-sm'>{item.desc}</p>
              
              <div className='flex gap-2 mt-2 flex-wrap'>
                
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Squere2