import React, { useContext, useState } from 'react';
import CloseIcon from '@mui/icons-material/Close';
import { Context } from '../../StateManagement/ContextAPI';
import LabelInputField from '../../Components/TextFieldComponent/LabelInputField';
import CustomButton from '../../Components/Buttons/CustomButton';


const DelearsModal = () => {

    const { setModalOpen } = useContext(Context);

    const[delearsInput,setDelearsInput]=useState({
        companyName:"",
        email:"",
        phoneNumber:"",
        address:"",
    });


    const hanleDelearsformSubmit = (e) => {
        e.preventDefault();
        console.log(delearsInput);
    }

    return (
        <div className='absolute top-1/2 left-1/2 transform -translate-x-1/2 bg-[#fff] -translate-y-1/2  z-999999 md:w-[500px] w-[95%] flex flex-col gap-y-2 shadow-xl rounded-xl p-6'>
            <div className='flex  items-center gap-x-4 w-full justify-between'>
                <h1 className='text-xl font-bold text-[#1e1e1e] text-shadow-2xs'>Dealers</h1>
                <CloseIcon onClick={() => setModalOpen(false)} className='cursor-pointer' />
            </div>

            <form onSubmit={hanleDelearsformSubmit}>
                      <LabelInputField label={'Company Name'} name={'companyName'} value={delearsInput.companyName} setState={setDelearsInput}/>
                      <LabelInputField label={'Email'} name={'email'} value={delearsInput.email} setState={setDelearsInput}/>
                      <LabelInputField type={'number'} label={'Phone Number'} name={'phoneNumber'} value={delearsInput.phoneNumber} setState={setDelearsInput}/>
                      <LabelInputField label={'Address'} name={'address'} value={delearsInput.address} setState={setDelearsInput}/>
                      <div className='w-full mt-3'>
                        <CustomButton type={'submit'} text={'Add Dealers'} textColor={'text-[#1e1e1e]'} fontWeight={'font-medium'} borderRadius={'rounded-lg'} width={'w-full'}/>
                      </div>
            </form>
        </div>
    )
}

export default DelearsModal