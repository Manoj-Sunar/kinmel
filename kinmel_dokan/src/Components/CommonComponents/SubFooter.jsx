import React, { useState } from 'react'
import CustomButton from '../Buttons/CustomButton';

const SubFooter = () => {
  const [email, setEmail] = useState("");

  return (
    <>
      <div className='md:py-10 py-5 p-3  md:p-25 bg-[#E9E9EA] flex flex-col md:flex-row items-center gap-y-3 md:justify-between justify-center'>
          <div className='flex md:gap-y-2 flex-col items-center justify-center md:justify-start md:items-start md:w-[40%]'>
            <h1 className='text-[#303030] font-bold md:text-[30px] text-[18px]'>Subscribe To Our Newsletter</h1>
            <p className='text-[#303030] text-[15px] pr-3 text-center md:text-start'>Subscribe To Our Newsletter for exclusive deals, adventure tips and new products alerts</p>

          </div>
          <div className='flex items-center gap-x-2 md:w-[60%] justify-end'>
            <input type="text" name="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' className='border border-gray-200 bg-white p-2 rounded-sm shadow-xs outline-none  text-[14px] md:w-[50%]' />
            <CustomButton type={'button'} text={'Subscribe'} bgColor={'bg-[#F7941D]'} pY={'py-1'} pX={'px-8'} borderRadius={'rounded-sm'}/>

          </div>
        </div>
      


     

     
    </>
  )
}

export default SubFooter