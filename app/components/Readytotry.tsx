
import React from 'react'
import Button from './props/buttton'

function Readytotry() {
  return (
    <section className='flex justify-center w-full items-center bg-gray-200 h-[200px]'>
        <div className='w-[70%]'>
            <div>
                <h1 className='text-5xl flex justify-center items-center'>Ready to try ClipGOAT?</h1>
                <p className=' flex justify-center text-2xl'>Start using our tool today and see the difference it makes.</p>
                <div className='flex justify-center'>
                <Button title="Try ClipGOAT for Free" href="/"  />
                </div>
            </div>
        </div>
    </section>
  )
}

export default Readytotry