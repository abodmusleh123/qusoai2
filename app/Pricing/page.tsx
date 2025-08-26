import React from 'react'
import Aaa from '@/app/components/props/Aaa'
import PricingNeeds from './PricingNeeds'

function page() {
  return (
    <section className='w-full flex justify-center mt-6'>
        <div className='w-[70%]'>
            <div className='pt-10'>
                <p className='bg-slate-200  rounded-4xl flex justify-center'>Sign up for free to get exclusive plans for your country</p>
                <h1 className='text-5xl font-bold flex justify-center pt-5'>10X your social media growth</h1>
                <p className='text-xl flex justify-center pt-5'> Get 15+ Social Media AI tools at the price of one.</p>
            </div>
            <div>
              <Aaa/>
              <PricingNeeds/>
            </div>
        </div>
    </section>
  )
}

export default page