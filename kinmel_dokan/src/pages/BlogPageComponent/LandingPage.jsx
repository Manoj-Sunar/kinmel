import React from 'react'

const LandingPage = ({page}) => {

    return (
        <div className='relative w-full h-[460px] overflow-hidden'>
            <img
                src={"/blogLandingImg.jpg"}
                alt=""
                className='w-full h-full object-cover'
            />

            {/* Optional: Overlay for better text contrast */}
            <div className='absolute inset-0 bg-black/40'></div>

            <div className={`w-full absolute   top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-[#F3F3F3] text-center z-10 flex flex-col ${page==='product-page'?"items-center":'md:items-start'} gap-y-3 py-2 md:px-25 md:p-5 p-3`}>
                <h1 className={`md:text-4xl text-2xl ${page==='product-page'?'font-bold w-full  text-center':'md:font-light font-medium md:w-[350px] text-start '} `}>How to Care for your Tactical Jackets</h1>
                <p className='text-md md:w-[400px] md:text-start text-start '>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea </p>
                <div className={`flex  w-full ${page==="product-page"?'justify-center':'justify-start'} items-center`}>
                    <button className=' border  border-white text-[#fff] cursor-pointer  md:px-4 px-8 p-3 rounded-3xl text-[14px]'>Read More</button>

                </div>
            </div>






        </div>
    )
}

export default LandingPage