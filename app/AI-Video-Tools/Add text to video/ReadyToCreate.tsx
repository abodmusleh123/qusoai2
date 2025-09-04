import React from 'react'
import Contentt2 from './Content2'
import Contentt3 from './Content3'
import Button from '../../components/props/Button'

function ScaleContent() {
  return (
    <section className='flex justify-center'>
        <div className='w-[60%]'>
          
      
        <div className='grid grid-cols-2 gap-20'>
            <div className='bg-purple-100 w-[600px] h-[300px]'>

            </div>
            <div className='flex flex-col  justify-center'>
              <h1 className='text-3xl mb-5'>Highlight the Text</h1>
              <p className='mb-5'>
                        Enhance readability and emphasis by adding backgrounds to your
                    <span>text. Choose from solid colors, gradients, or semi-transparent options</span>
                    <span>to make your text stand out. Use block effects for bold, attention-</span>
                    <span>grabbing titles and important information. Improve visibility against</span>
                    <span>busy backgrounds with customizable text outlines, including</span>
                    <span>adjustable thickness, color, and style. Add depth and dimension with</span>
                    <span>shadow effects, featuring customizable color, blur radius, offset, and</span>
                    <span>opacity.</span>
                    <Button title='Add Text to Video Online'/>
                </p>
            </div>
        </div>
        <Contentt2/>
        <Contentt3/>
        </div>
    </section>
  )
}

export default ScaleContent