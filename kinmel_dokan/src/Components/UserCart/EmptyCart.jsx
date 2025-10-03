import React from 'react'

const EmptyCart = () => {
  return (
    <div className='w-full p-10 gap-y-5 flex flex-col items-center justify-center'>
        <img src="/shopping.png" alt=""/>
        <h1 className='text-4xl font-bold text-[#E5A000] text-shadow-xs'>Your Cart is Cart</h1>
    </div>
  )
}

export default EmptyCart