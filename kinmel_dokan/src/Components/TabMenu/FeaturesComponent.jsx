import React from 'react'

const FeaturesComponent = ({ data }) => {
    return (
      
            <div className='flex md:gap-x-15 text-[#2D1D18] items-center md:justify-start justify-between py-2 border-b border-[#B2B2B2] text-[15px]'>
                <h1 className=''>{data.category}</h1>
                <p className='font-medium'>{data.value}</p>
            </div>
        
    )
}

export default FeaturesComponent