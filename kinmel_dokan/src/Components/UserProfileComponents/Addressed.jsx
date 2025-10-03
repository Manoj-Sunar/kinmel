import  { useState } from 'react'
import LabelInputField from '../TextFieldComponent/LabelInputField'
import CustomButton from '../Buttons/CustomButton'


const Addressed = () => {
    const [userAddress, setUserAddress] = useState([
        {
            district: '',
            city: '',
            fullAddress: '',
        },
    ])
    return (
        <div className='flex flex-col  md:w-[60%]'>

            <div className='border border-gray-200 rounded-md shadow-sm p-8 flex flex-col gap-y-5'>


                <div className='flex items-center justify-between  '>
                    <h1 className='text-xl font-bold text-[#303030]'>Save Address</h1>
                    <CustomButton type={'button'} text={'Add Address'} textColor={'text-[#1e1e1e]'} bgColor={'bg-[#FEF9E6]'} width={'w-[145px]'} borderColor={'border-[#757575]'} fontWeight={'font-medium'}/>
                </div>

                <form className='flex flex-col gap-y-5'>
                    <div className='flex flex-col gap-y-1 border border-gray-200 shadow-sm rounded-sm p-5'>
                        <h1 className='text-lg font-medium text-[#303030]'>Address 1</h1>
                        <div className='flex items-center gap-x-2'>
                            <LabelInputField label={'District'} name={'district'} setState={setUserAddress} />
                            <LabelInputField label={'City'} name={'city'} setState={setUserAddress} />
                        </div>
                        <LabelInputField label={'Full Address'} name={'fullAddress'} setState={setUserAddress} />
                        <div className='flex items-center gap-x-3 w-full mt-2'>
                            <CustomButton type={'button'} text={'Delete Address'} bgColor={'bg-[#fff]'} borderColor={'border-gray-400'} width={'w-[50%]'} textColor={'text-gray-500'} fontWeight={'font-medium'}/>
                            <CustomButton type={'button'} text={'Edit Address'} bgColor={'bg-[#F9C301]'} width={'w-[50%]'} textColor={'text-[#1e1e1e]'} fontWeight={'font-medium'}/>

                        </div>

                    </div>
                    <div className='flex flex-col gap-y-1 border border-gray-200 shadow-sm rounded-sm p-5'>
                        <h1 className='text-lg font-medium text-[#303030]'>Address 1</h1>
                        <div className='flex items-center gap-x-2'>
                            <LabelInputField label={'District'} name={'district'} setState={setUserAddress} />
                            <LabelInputField label={'City'} name={'city'} setState={setUserAddress} />
                        </div>
                        <LabelInputField label={'Full Address'} name={'fullAddress'} setState={setUserAddress} />
                        <div className='flex items-center gap-x-3 w-full mt-2'>
                            <CustomButton type={'button'} text={'Delete Address'} bgColor={'bg-[#fff]'} borderColor={'border-gray-400'} width={'w-[50%]'} textColor={'text-gray-500'} fontWeight={'font-medium'}/>
                            <CustomButton type={'button'} text={'Edit Address'} bgColor={'bg-[#F9C301]'} width={'w-[50%]'} textColor={'text-[#1e1e1e]'} fontWeight={'font-medium'}/>

                        </div>

                    </div>

                </form>
            </div>
        </div>
    )
}

export default Addressed