import React, { useContext, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { Context } from '../../StateManagement/ContextAPI';
import LabelInputField from '../../Components/TextFieldComponent/LabelInputField';
import CustomButton from '../../Components/Buttons/CustomButton';



const AddCustomerModal = () => {
    const { setModalOpen } = useContext(Context);
    const[customerInputs,setCustomerInputs]=useState({
            firstName:"",
            lastName:"",
            email:"",
            phone:"",
            address:"",
    })

    const handleAddCustomerFormSubmit=(e)=>{
        e.preventDefault();
        console.log(customerInputs)
    }

    return (
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 bg-[#fff] -translate-y-1/2  z-999999 md:w-[550px] w-[90%] flex flex-col gap-y-2 shadow-xl rounded-xl md:p-6 p-5'>
            <div className='flex items-center justify-between'>
                <h1 className='text-xl font-bold text-[#1e1e1e] text-shadow-2xs'>Add Customers</h1>
                <CloseIcon onClick={() => setModalOpen(false)} className='cursor-pointer' />
            </div>

            <form onSubmit={handleAddCustomerFormSubmit} className='flex flex-col gap-y-1'>
                <div className='flex items-center gap-x-2 flex-col md:flex-row'>
                    <LabelInputField label={'First Name'} name={'firstName'} value={customerInputs.firstName} setState={setCustomerInputs}/>
                    <LabelInputField label={'Last Name'} name={'lastName'} value={customerInputs.lastName} setState={setCustomerInputs}/>
                </div>
                    <LabelInputField label={'Email'} name={'email'} value={customerInputs.email} setState={setCustomerInputs}/>
                    <LabelInputField type={'number'} label={'Phone Number'} name={'phone'} value={customerInputs.phone} setState={setCustomerInputs}/>
                    <LabelInputField label={'Address'} name={'address'} value={customerInputs.address} setState={setCustomerInputs}/>
                     <div className='w-full mt-2'>
                     <CustomButton type={'submit'} text={'Add Customer'} textColor={'text-[#1e1e1e]'} borderRadius={'rounded-lg'} fontWeight={'font-medium'} width={'w-full'}/>
                     </div>
            </form>
        </div>

    )
}

export default AddCustomerModal