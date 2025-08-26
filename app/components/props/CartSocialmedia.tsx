'use client';
import React, { useState } from 'react';

type CardProps = {
  title: string;
  desc: string;
  img?: string;
};

type CartSocialmediaProps = {
  cards: CardProps[];
};

function CartSocialmedia({ cards }: CartSocialmediaProps) {
  const [current, setCurrent] = useState(0);

  const visibleCount = 4; 

  const next = () =>
    setCurrent((prev) => (prev + 1 <= cards.length - visibleCount ? prev + 1 : prev));
  const prev = () => setCurrent((prev) => (prev - 1 >= 0 ? prev - 1 : prev));

  return (
    <section className="w-full flex flex-col items-center mt-10">
      <div className="w-full flex justify-center items-center relative">
        
        <div className="overflow-hidden w-full max-w-5xl px-10">
          <div
            className="flex transition-transform duration-500 gap-6"
            style={{
              transform: `translateX(-${current * 25}%)`,
            }}
          >
            {cards.map((card, idx) => (
              <div
                key={idx}
                className="bg-[#F3FCE8] h-80 min-w-[50%] max-w-[50%] rounded-xl flex flex-col justify-center items-start p-8 border-8 border-white shadow-xl/20 overflow-hidden"
                style={{
                  marginRight: idx !== cards.length - 1 ? '1.5rem' : '0',
                }}
              >
                <h2 className="text-xl font-bold mb-2 text-green-900">{card.title}</h2>
                <p className="mb-4 text-base text-green-900">{card.desc}</p>
                <div className="bg-white rounded-lg h-32 w-full mt-2 flex items-center justify-center border border-green-100">
                  {card.img ? (
                    <img
                      src={card.img}
                      alt={card.title}
                      className="h-full max-h-28 object-contain"
                    />
                  ) : (
                    <span className="text-gray-400">No Image</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
        <div >
            <button
          onClick={prev}
          className="absolute left-0 bg-[#E9E1FF] px-4 py-2 rounded-lg font-bold border border-fuchsia-300 hover:bg-fuchsia-100 duration-200 z-10"
          disabled={current === 0}
        >
          ◀
        </button>
        <button
          onClick={next}
          className="absolute right-0 bg-[#E9E1FF] px-4 py-2 rounded-lg font-bold border border-fuchsia-300 hover:bg-fuchsia-100 duration-200 z-10"
          disabled={current >= cards.length - visibleCount}
        >
          ▶
        </button>
        </div>
        
      </div>
    </section>
  );
}

export default CartSocialmedia;