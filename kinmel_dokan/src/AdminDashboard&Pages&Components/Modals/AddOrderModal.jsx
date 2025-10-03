import React, { useContext, useState } from 'react'
import CloseIcon from '@mui/icons-material/Close';
import { Context } from '../../StateManagement/ContextAPI';
import LabelInputField from '../../Components/TextFieldComponent/LabelInputField';
import CustomButton from '../../Components/Buttons/CustomButton';


const AddOrderModal = () => {


  const { setModalOpen } = useContext(Context);

  const [OrderInputs, setOrderInputs] = useState({
    customerName: "",
    email: "",
    phoneNumber: "",
    productName: "",
    productId: "",
    size: "",
    color: "",
    quantity: "",
    price: "",
    deliveryAddress: "",
    modeOfPayment: "",
  });

  const handleAddOrderFormSubmit=(e)=>{
    e.preventDefault();
    console.log(OrderInputs);
  }

  return (
    <div className='absolute  top-1/2 left-1/2 transform -translate-x-1/2 bg-[#fff] -translate-y-1/2  z-999999 md:w-[550px] scale-y-80 md:scale-100 flex flex-col gap-y-2 shadow-xl rounded-xl w-[95%] p-6'>
      <div className='flex  items-center gap-x-4 w-full justify-between'>
        <h1 className='text-xl font-bold text-[#1e1e1e] text-shadow-2xs'>Add Order</h1>
        <CloseIcon onClick={() => setModalOpen(false)} className='cursor-pointer' />
      </div>

      <form onSubmit={handleAddOrderFormSubmit} className='flex flex-col gap-y-1 p-2'>
        <LabelInputField label={"Customer Name"} name={"customerName"} value={OrderInputs.customerName} setState={setOrderInputs} />
        <LabelInputField label={"Email"} name={"email"} value={OrderInputs.email} setState={setOrderInputs} />
        <LabelInputField type={'number'} label={"Phone Number"} name={"phoneNumber"} value={OrderInputs.phoneNumber} setState={setOrderInputs} />
        
        <div className='flex items-center flex-col md:flex-row gap-x-2'>
          <LabelInputField label={"Product Name"} name={"productName"} value={OrderInputs.productName} setState={setOrderInputs} />
          <LabelInputField label={"Product Id"} name={"productId"} value={OrderInputs.productId} setState={setOrderInputs} />
        </div>

        <div className='flex items-center flex-col md:flex-row  gap-x-2'>
          <LabelInputField label={"Size"} name={"size"} value={OrderInputs.size} setState={setOrderInputs} />
          <LabelInputField label={"Color"} name={"color"} value={OrderInputs.color} setState={setOrderInputs} />
        </div>
        
        <div className='flex items-center flex-col md:flex-row  gap-x-2'>
          <LabelInputField type={'number'} label={"Quantity"} name={"quantity"} value={OrderInputs.quantity} setState={setOrderInputs} />
          <LabelInputField type={'number'} label={"Price"} name={"price"} value={OrderInputs.price} setState={setOrderInputs} />
        </div>
        <LabelInputField label={"Delivery Address"} name={"deliveryAddress"} value={OrderInputs.deliveryAddress} setState={setOrderInputs} />
        <LabelInputField label={"Mode of Payment"} name={"modeOfPayment"} value={OrderInputs.modeOfPayment} setState={setOrderInputs} />
            
            <div className='mt-2 w-full'>
            <CustomButton type={'submit'} text={"Add Order"} width={'w-full'} borderRadius={'rounded-md'} textColor={"text-[#1e1e1e]"} fontWeight={'font-medium'}/>
            </div>
      </form>

    </div>
  )
}

export default AddOrderModal