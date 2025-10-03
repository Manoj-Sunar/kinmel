import React, { useContext, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import LabelInputField from '../../Components/TextFieldComponent/LabelInputField';
import CustomButton from '../../Components/Buttons/CustomButton';




const ShippmentsModal = () => {
     const{setModalOpen}=useContext(Context);
    const[shippmentInputs,setShippmentsInputs]=useState({
        customerName:"",
        shippmentAddress:"",
        orderDate:"",
        deliveryDate:"",
        status:"",
    })

    const hanleShippmetsformSubmit=(e)=>{
        e.preventDefault();
        console.log(shippmentInputs);
    }

  return (
    <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 bg-[#fff] -translate-y-1/2  z-999999 md:w-[500px] w-[95%] flex flex-col gap-y-2 shadow-xl rounded-xl p-6'>
    <div className='flex  items-center gap-x-4 w-full justify-between'>
        <h1 className='text-xl font-bold text-[#1e1e1e] text-shadow-2xs'>Shippments</h1>
        <CloseIcon onClick={() => setModalOpen(false)} className='cursor-pointer' />
    </div>

    <form onSubmit={hanleShippmetsformSubmit} className='flex flex-col'>
              <LabelInputField label={'Customer Name'} name={'customerName'} value={shippmentInputs.customerName} setState={setShippmentsInputs}/>
              <LabelInputField label={'Shippment Address'} name={'shippmentAddress'} value={shippmentInputs.shippmentAddress} setState={setShippmentsInputs}/>
              <LabelInputField type={'date'} label={'Order Date'} name={'orderDate'} value={shippmentInputs.orderDate} setState={setShippmentsInputs}/>
              <LabelInputField type={'date'} label={'Delivery Date'} name={'deliveryDate'} value={shippmentInputs.deliveryDate} setState={setShippmentsInputs}/>
              <LabelInputField  label={'Status'} name={'status'} value={shippmentInputs.status} setState={setShippmentsInputs}/>
              <div className='w-full mt-3'>
                <CustomButton type={'submit'} text={'Add Shippment'} textColor={'text-[#1e1e1e]'} fontWeight={'font-medium'} borderRadius={'rounded-lg'} width={'w-full'}/>
              </div>
    </form>
</div>
  )
}

export default ShippmentsModal