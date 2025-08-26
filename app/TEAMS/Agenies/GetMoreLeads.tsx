import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>Get More Leads Without Burning Out—</h1>
            <h2 className='text-5xl flex justify-center md-5'>quso.ai Has You Covered</h2>
            <p className=' flex justify-center'>Whether you’re a social media manager, marketer, or a busy solopreneur, quso.ai gives you</p>
            <p className=' flex justify-center'>all the tools you need to simplify content production workflow for your marketing agency.</p>

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Boost SEO With Smarter Social Media Content</h1>
                <p className='mb-5'>
                    Let search engines find your social media content
                    <span>effortlessly. With AI-generated transcripts, your content</span>
                    <span>ranks higher, attracts more clicks, and keeps audiences</span>
                    <span>hooked longer.</span>
                    
                    
                    
                </p>
             
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
        </div>
        <Content2/>
        <Content3/>
        
        </div>
    </section>
  )
}

export default TurnYour