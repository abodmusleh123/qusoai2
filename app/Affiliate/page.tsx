import HowItWorks from '@/components/affiliate/HowItWorks'
import WhyJoinUs from '@/components/affiliate/WhyJoinUs'
import Button from '@/components/props/Buttton'
import React from 'react'

export default function page() {
    
  return (
    <section >
        <div className='flex  justify-center w-full'>
        <div className='w-[70%]'>

            <div >
                <h1 className='text-6xl flex justify-center text-balance'>ClipGOAT's Affiliate Program</h1>
                <p className='flex justify-center py-5'>Earn 20% commission on every referral for up to 12 months</p>

                <div className='flex justify-center'>
                <Button title="Become a ClipGOAT Affiliate " href='/'  />
                </div>
                <WhyJoinUs />
            </div> 

        </div>
        </div>
        <HowItWorks />
    </section>
  )
}
