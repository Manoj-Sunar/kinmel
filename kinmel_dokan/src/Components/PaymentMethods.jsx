import  { useState } from 'react';
import CreditCardIcon from '@mui/icons-material/CreditCard';
import WalletIcon from '@mui/icons-material/Wallet';
import DeleteOutlineOutlinedIcon from '@mui/icons-material/DeleteOutlineOutlined';
import BorderColorOutlinedIcon from '@mui/icons-material/BorderColorOutlined';






import CustomButton from './Buttons/CustomButton';
import RadioButton from './TextFieldComponent/RadioButton';
import ProductSubtotal from './ProductSubtotal';

const PaymentMethods = () => {

  const [selectedOption, setSelectedOption] = useState("");

  const paymentFormSubmit = (e) => {
    e.preventDefault();
    console.log(selectedOption);
  }

  return (
    <div className='md:mt-28 mt-32 flex flex-col gap-y-4 md:p-10  py-5 md:items-center justify-center bg-[#f5f5f5] p-2'>
      <div className='md:p-8 py-8 px-4 flex flex-col gap-y-2 border border-gray-200 bg-white shadow-xs rounded-sm'>
        <div className='flex flex-col mb-2'>
          <h1 className='font-bold text-[#303030] text-xl  '>Select Payment Menthod</h1>
          <p>Lorem Ipsum Dolor Sit</p>
        </div>
        <form onSubmit={paymentFormSubmit} className='flex flex-col gap-y-3'>
          <SavedPaymentMethods selectedOption={selectedOption} setSelectedOption={setSelectedOption} />
          <OtherPaymentMethods selectedOption={selectedOption} setSelectedOption={setSelectedOption} />

          <ProductSubtotal/>
          <CustomButton type={'submit'} text={"Pay Now"} textColor={'text-[#1E1E1E]'} width={'w-full'} pY={'py-2'} bgColor={'bg-[#F7941D]'} fontWeight={'font-medium'} borderRadius={'rounded-sm'}/>
        </form>
      </div>
    </div>
  )
}





export const SavedPaymentMethods = ({ selectedOption, setSelectedOption }) => {


  return (
    <>

      <div className='flex flex-col md:w-[700px] gap-y-3 border border-gray-300 rounded-sm shadow-xs md:p-5 p-3'>
        <h1 className='text-[#303030] font-bold'>My Saved Payment method</h1>
        <div className='flex flex-col gap-y-4'>

          <div className='flex items-center justify-between'>
            <img src="/payment/visacard.png" alt="" className='w-[30px] ' />
            <div className='flex text-sm flex-col items-start justify-center'>
              <h3 >1234 60** **** 1234</h3>
              <span className='text-[#767676] text-[14px] '>Credit/ Debit Card</span>
            </div>
            <div className='w-[100px]'>
              <img src="/payment/cvv.png" alt="" className='w-full object-cover' />
            </div>
            <RadioButton name="payment" value="saved_visa" setState={setSelectedOption} state={selectedOption} />
          </div>


          <div className='flex items-center justify-between text-sm'>
            <img src="/payment/esewa.png" alt="" className='w-[30px] object-cover' />
            <div className='flex flex-col items-start justify-center'>
              <h3 className='text-[14px] font-medium'>1234 60** **** 1234</h3>
              <span className='text-[#767676] text-[14px] text-medium'>Credit/ Debit Card</span>
            </div>
            <div className='w-[100px]'>

            </div>
            <RadioButton name="payment" value="saved_esewa" setState={setSelectedOption} state={selectedOption} />
          </div>

        </div>
      </div>

    </>
  )
}



export const OtherPaymentMethods = ({ selectedOption, setSelectedOption }) => {

  return (
    <>
      <div className='flex flex-col md:w-[700px] gap-y-3 border border-gray-300 rounded-sm shadow-xs p-5'>
        <h1 className='text-[#303030] font-bold'>Other Payment Methods</h1>
        <div className='flex flex-col gap-y-4 text-sm'>

          <div className='flex items-center justify-between'>
            <CreditCardIcon sx={{  color: '#F9C301' }} className='text-sm md:text-md'/>
            <div className='flex flex-col items-start justify-center'>
              <h3 >1234 60** **** 1234</h3>
              <span className='text-[#767676] text-[14px] text-medium'>Credit/ Debit Card</span>
            </div>
            <div className='w-[100px] flex justify-center gap-x-2'>
              <img src="/payment/visacard.png" alt="" className='w-[30px]' />
              <img src="/payment/mastercard.png" alt="" className='w-[30px]' />
            </div>
            <RadioButton name="payment" value="other_visa" setState={setSelectedOption} state={selectedOption} />
          </div>


          <div className='flex items-center justify-between text-sm'>
            <WalletIcon sx={{ color: '#F9C301' }} className='text-sm md:text-md'/>
            <div className='flex flex-col items-start justify-center px-3'>
              <h3 className='md:text-[14px] '>1234 60** **** 1234</h3>
              <span className='text-[#767676] md:text-[14px]'>Credit/ Debit Card</span>
            </div>
            <div className='w-[100px] flex justify-center gap-x-2'>
              <img src="/payment/esewa.png" alt="" className='w-[25px]' />
              <img src="/payment/khalti.png" alt="" className='w-[25px]' />
            </div>
            <RadioButton name="payment" value="other_esewa" setState={setSelectedOption} state={selectedOption} />
          </div>

        </div>
      </div>
    </>
  )
}




export const AddPaymentMethods=()=>{

  return (
    <>
      <div className='flex flex-col md:w-full gap-y-3  p-5'>
       
        <div className='flex flex-col gap-y-4'>
          <div className='flex items-center justify-between'>
            <img src="/payment/esewa.png" alt="" className='w-[30px] object-cover' />
            <div className='flex flex-col items-start justify-center'>
              <h3 className='text-[14px] font-medium'>1234 60** **** 1234</h3>
              <span className='text-[#767676] text-[14px] text-medium'>Credit/ Debit Card</span>
            </div>
            <div className='w-[100px]'>

            </div>

            <div className='flex items-center gap-x-2'>
                <DeleteOutlineOutlinedIcon className='border border-gray-200 text-red-400 rounded-sm cursor-pointer' sx={{minWidth:'25px',minHeight:'25px' ,width:'25px',height:'25px',padding:'4px'}}/>
                <BorderColorOutlinedIcon className='border border-gray-200 text-green-400 rounded-sm cursor-pointer' sx={{minWidth:'25px',minHeight:'25px' ,width:'25px',height:'25px',padding:'4px'}}/>
            </div>
        
          </div>

        </div>


      </div>
    
    </>
  )
}



export default PaymentMethods