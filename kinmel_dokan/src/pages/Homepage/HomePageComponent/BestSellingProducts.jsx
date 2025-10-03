import React from 'react'
import CustomButton from '../../../Components/Buttons/CustomButton'
import ProductsCards from '../../../Components/CommonComponents/ProductsCards'

const BestSellingProducts = () => {


    return (
        <div className='md:py-16 md:px-25 py-10 px-6 flex flex-col md:gap-y-20 gap-y-15'>
            <div className='flex justify-between items-center'>
                <h1 className='font-bold text-gray-900 text-xl'>Best Selling Products</h1>

                <div className='flex items-center justify-center gap-x-2 rounded-sm'>
                  <CustomButton text={'View All'} bgColor={'bg-[#F7941D]'} textColor={'text-[#FAFAFA]'} pY={'py-2'} pX={'px-5'} fontSize={'text-md'} borderRadius={'rounded-sm'}/>
                </div>
            </div>

            <div className='grid md:grid-cols-4 md:gap-4 gap-8'>
                {
                    [1,2,3,4].map((item,index)=><ProductsCards key={index}/>)
                }
            </div>

        </div>
    )


}

export default BestSellingProducts