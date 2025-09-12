import React from 'react';

type VideoCardProps = {
  title: string;
  description: string;
  duration: string;
  thumbnail: string;

};

export default function Getstarted({ title, description, duration, thumbnail,  }: VideoCardProps) {
  return (
    <div className='rounded-xl shadow-md p-4 bg-white w-[450px]'>
      <div className="mb-2">
        <img src={thumbnail} alt='a'className="rounded-md w-full h-[150px] object-cover" />
      </div>
      <h3 className="font-bold text-[#0f1a18] text-lg">{title}</h3>
      <p className="text-gray-600 text-sm mb-2">{description}</p>
      <button className="flex text-[#0f1a18] justify-center w-full items-center gap-2 px-3 py-1 border rounded-md text-sm bg-white">
        ▶ {duration} watch
      </button>
    </div>
  );
}