import React from 'react'
import Square from '@/app/components/props/Square';
import Button from './props/Button';

function YourShortcut() {
  return (
    <section className='w-full flex justify-center mt-6'>
        <div className='w-[70%]'>

            <div>
            <button className='bg-[#F3E8FF] px-4 rounded-2xl '>Al Content Creator</button>
            <p className='text-6xl mt-3'>Your Shortcut To Creating <br /> Stellar Content</p>

            <div className='flex items-center justify-between mt-7'>
            <p>From ideas to impactful posts in seconds – powered by AI. <br />
            quso.ai is now capable of generating content from just an idea.
            </p>
            <Button title="Create Content Now"/>
            </div>
            <Square/>
            </div>

        </div>
        </section>
  )
}

export default YourShortcut