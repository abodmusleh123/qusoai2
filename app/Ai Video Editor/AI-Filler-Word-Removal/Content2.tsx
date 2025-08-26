import React from 'react'

function Content2() {
  return (
    <section className='mt-40'>
        
             <div >
                <div className='grid grid-cols-2 gap-20'>
            <div className='flex flex-col  justify-center'>
                <h1 className='text-3xl mb-5'>One-click silence removal</h1>
                <p className='mb-5'>
                        You can expect the sensitivity of the tool to capture different types of
                    <span>speech patterns over time as the AI model is trained on the go,</span>
                    <span>ensuring a more personalized silence removal experience. quso.ai’s</span>
                    <span>detects long awkward silences from your recordings and removes</span>
                    <span>them instantly, leaving you with a crisp sound quality.</span>
                </p>
                <button className='p-2 px-3 border-1 rounded-xl '>Remove filler words from video</button>
            </div>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            </div>
        </div>
        
    </section>
  )
}

export default Content2