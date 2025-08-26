import React from 'react'
import Button from './props/Button';
const prices = [
  { title: "Basic", desc: "Basic features", price: "$49" },
  { title: "Pro", desc: "Pro features", price: "$29" },
  { title: "Enterprise", desc: "All features", price: "$249" },
  { title: "Enterprise", desc: "All features", price: "$55" },
  { title: "Enterprise", desc: "All features", price: "$60" },
  { title: "Enterprise", desc: "All features", price: "$69" },
];

function Serviceprice() {
  return (
    <section className='w-full flex justify-center mt-6 bg-black text-white'>
      <div className='w-[70%] '>
        <div className='grid grid-cols-1 md:grid-cols-2  p-6'>
            
          <div className='flex flex-col justify-center items-start'>
            <h1 className='text-5xl'>One Platform, Endless <br />Possibilities</h1>
            <p className='mt-5'>Why juggle multiple tools when quso.ai simplifies your digital workflow and <br />
              saves you money—all in one place.
            </p>
          </div>
          <div className='bg-white text-black p-5 rounded-2xl mt-6'>
            <div >
              {prices.map((item, idx) => (
                <div key={idx} className="mb-4">
                  <h2 className=" text-xl font-bold">{item.title}</h2>
                    <div className='flex items-center justify-between'>
                  <p>{item.desc}</p>
                  <span className='font-bold '>{item.price}</span>
                    </div>
                </div>
              ))}
            </div>
                <div className='flex flex-col  rounded-full bg-slate-400 p-6'>
                    <h1 className='flex justify-between'>what you spend otherwise <span>$519/mo</span></h1>
                    <div className='flex justify-between'>
                    <Button title="Join the quso.ai Family" />
                    <p className='text-5xl'>$49/mo</p>
                    </div>
                </div>
          </div>

        </div>
      </div>
    </section>
  )
}


export default Serviceprice