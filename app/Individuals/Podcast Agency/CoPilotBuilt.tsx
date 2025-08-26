import React from 'react'
import Content2 from './Content2'
import Content3 from './Content3'


function TurnYour() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
          <div>

            <h1 className='text-5xl flex justify-center '>quso.ai Is a Social Media Co-Pilot Built</h1>
            <h2 className='text-5xl flex justify-center md-5'>for Podcasting Agencies
              <p className='flex justify-center'>Whether you’re a podcast creator, editor, or marketer, quso.ai gives you all the tools you</p>
              <p className='flex justify-center'>need to simplify your podcast content production workflow.</p>
</h2>
            

          </div>
        <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Full Transcripts and Subtitles</h1>
                <p className='mb-5'>
                   Generate full transcripts with human-like accuracy,
                    <span>complete with speaker identification and timestamps</span>
                    <span>using quso.ai. This feature ensures that your podcast.</span>
                    <span>episodes are accessible to a wider audience, including</span>
                    <span>those with hearing impairments. You can download SRT</span>
                    <span>files with ready-to-use subtitles, compatible with</span>
                    <span>YouTube and your favorite video editing software. These</span>
                    <span>transcripts and subtitles enhance the accessibility and</span>
                    <span>SEO of your content, making it easier for new listeners to</span>
                    <span>discover your podcast.</span>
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