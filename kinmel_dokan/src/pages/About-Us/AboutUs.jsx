import React from 'react'
import SubFooter from '../../Components/CommonComponents/SubFooter'
import CustomButton from '../../Components/Buttons/CustomButton'

const AboutUs = () => {
    return (
        <div className='mt-[148px] '>
            <div className='flex flex-col md:flex-row items-center justify-between md:gap-x-20 gap-y-10 md:px-30 md:py-10 p-5'>
                <div className='md:w-[40%] flex flex-col gap-y-2 items-start justify-start'>
                    <span className='p-1   rounded-sm bg-[#F7941D] text-[#1e1e1e] font-medium'>Our Story</span>
                    <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.</p>
                </div>
                <div className='md:w-[45%] '>
                    <img src="https://img.freepik.com/premium-photo/online-fashion-shopping-with-laptop_23-2150400630.jpg?ga=GA1.1.25882623.1743248035&semt=ais_hybrid&w=740" alt="" className='w-full h-full object-contain' />
                </div>
            </div>

            <div className='flex flex-col items-center justify-center md:px-30 md:py-10 p-5   gap-y-3'>
                <h1 className='font-bold text-[#1e1e1e] text-xl'>Our Goals</h1>
                <div className='grid md:grid-cols-3 gap-5'>
                    {
                        [1, 2, 3].map((item, index) => <div className='border border-gray-400 rounded-sm p-5'>
                                 <h1>Heading</h1>
                                 <p className='text-[#757575]'>por incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris </p>
                        </div>)
                    }
                </div>
            </div>

            <div className='w-full h-[400px] relative'>
                  <img src="/aboutus.jpg" alt="" className='w-full h-full object-cover' />
                  <div className='absolute top-1/2 md:left-1/6 left-1/2 p-2 gap-y-3 flex flex-col items-sum-photo/online-fashion-shopping-with-laptop_tart justify-center transform -translate-x-1/2 -translate-y-1/2 md:w-[400px] w-full'>
                       <h1 className='md:text-3xl text-2xl font-bold '>Your trusted online shop</h1>
                       <p className='md:text-lg text-[18px] font-medium text-gray-900'>
                        Praesent sed semper metus. Nunc aliquet dolor mauris, et fringilla elit gravida eget. Nunc consequat auctor urna a placerat.
                       </p>
                       <CustomButton type={'button'} text={'Shop Now'} bgColor={"bg-[#F7941D]"} borderRadius={'rounded-sm'} pY={'py-2 px-5'} fontWeight={'font-medium'}/>
                  </div>
            </div>
            <SubFooter/>
        </div>
    )
}

export default AboutUs