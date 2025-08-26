import React from 'react'
import Button from './props/Button'
import Square2 from './props/Squere2'

function Experience() {
  return (
    <section className='w-full flex justify-center mt-6'>
        <div className='w-[70%]'>

            <div>
            <button className='bg-[#F3E8FF] px-4 rounded-2xl '>Al Content Creator</button>
            <p className='text-6xl mt-3'>The 'No-Experience-Needed' <br /> Video Editor</p>

            <div className='flex items-center justify-between mt-7'>
            <p>Convert any video into professional content with just one upload.
            </p>
            <Button title="Edit Videos Now"/>
            </div>
            <Square2/>
            </div>

        </div>
        </section>
  )
}

export default Experience