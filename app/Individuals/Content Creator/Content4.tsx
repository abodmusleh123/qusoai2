import React from 'react'
import Botton from '@/app/components/props/Button';
function Content2() {
  return (
    <section className='mt-40'>
        
             <div >
                <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
                <h1 className='text-3xl mb-5'>Track What Works And Scale Your Growth</h1>
                <p className='mb-5'>
                        Get detailed analytics that show which content performs best, when
                    <span>your audience is most engaged, and how to optimize your strategy</span>
                    <span>Track performance across all platforms from one dashboard, identify</span>
                    <span>content trends, and make data-backed decisions about what to</span>
                    <span>create next.</span>
                   
                    
                </p>
                
            </div>
            </div>
             <div className='flex justify-center my-5'>
            <Botton title="Start creating for free" />
            </div>
        </div>
        
    </section>
  )
}

export default Content2