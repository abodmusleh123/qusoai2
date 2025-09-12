'use client';
import React, { useState } from 'react';

type FAQ = {
  question: string;
  answer: string;
};

type AskedProps = {
  faqs: FAQ[];
};

const Asked: React.FC<AskedProps> = ({ faqs }) => {
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section className="w-full flex justify-center mt-6">
      <div className="w-[50%]">
        <h1 className="text-4xl font-bold flex justify-center">
          Frequently Asked Questions
        </h1>
        <p className="mt-3 flex justify-center text-center">
          Build an engaging social presence with our AI marketing team. From content ideation to execution, we help you grow authentically.
        </p>
        <div className="mt-8 ">
          {faqs.map((faq, idx) => (
            <div key={idx} className=" py-4 my-5 p-8 bg-white rounded-2xl">
              <div
                className="flex items-center justify-between cursor-pointer"
                onClick={() => setOpenIdx(openIdx === idx ? null : idx)}
              >
                <span className="font-semibold">{faq.question}</span>
                <span className="text-2xl select-none">
                  {openIdx === idx ? '✕' : '+'}
                </span>
              </div>
              <div
                className="mt-3 text-gray-700 transition-all duration-300 ease-in-out overflow-hidden"
                style={{
                  maxHeight: openIdx === idx ? '500px' : '0px',
                  opacity: openIdx === idx ? 1 : 0,
                }}
              >
                {openIdx === idx && faq.answer}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Asked;
