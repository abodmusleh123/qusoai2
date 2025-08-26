import React from 'react'

function Content3() {
  return (
    <section className='mt-40'>
         <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Create engaging viewing experience</h1>
              <p className='mb-5'>
                        By reducing filler words, you create a more engaging viewing
                    <span>experience that keeps your audience’s attention. Viewers are less</span>
                    <span>likely to tune out when the content flows smoothly without</span>
                    <span>interruptions. This can lead to higher completion rates for your</span>
                    <span>videos, ultimately boosting your reach and impact.</span>
                </p>
              <button className='p-2 px-3 border-1 rounded-xl '>Remove filler words instantly</button>
            </div>
        </div>
    </section>
  )
}

export default Content3