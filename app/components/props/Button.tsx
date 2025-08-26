import React from 'react'
type Props = {
  title?: string;
}
function Button({title="",}:Props) {
  return (
    <div>
        <button className='bg-black text-white hover:bg-white hover:text-black duration-300 p-2 rounded-xl border'>{title}</button>
        </div>
  )
}

export default Button