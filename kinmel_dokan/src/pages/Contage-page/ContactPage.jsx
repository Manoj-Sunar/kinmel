import { useState } from 'react'

import ArrowForwardOutlinedIcon from '@mui/icons-material/ArrowForwardOutlined';


import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import InputField from '../../Components/TextFieldComponent/InputField';
import TextAreaField from '../../Components/TextFieldComponent/TextAreaField';
import CustomButton from '../../Components/Buttons/CustomButton';



const ContactPage = () => {
    const [InputContactDetails, setInputContactDetails] = useState({
        fullName: "",
        contactNumber: "",
        email: "",
        message: "",
    });

 


    const handleContactSubmitForm = (e) => {
        e.preventDefault();
        console.log(InputContactDetails);
    }

    const data = [
        {
            icon: <LocationOnOutlinedIcon sx={{ fontSize: '16px' }} />,
            status: 'Visit us',
            value1: 'Flagship Store',
            value2: 'Thamel Kathmandu, 44600',

        },
        {
            icon: <LocationOnOutlinedIcon sx={{ fontSize: '16px' }} />,
            status: 'Visit us',
            value1: 'Flagship Store',
            value2: 'Thamel Kathmandu, 44600',

        },
        {
            icon: <LocationOnOutlinedIcon sx={{ fontSize: '16px' }} />,
            status: 'Visit us',
            value1: 'Flagship Store',
            value2: 'Thamel Kathmandu, 44600',

        },
        {
            icon: <LocationOnOutlinedIcon sx={{ fontSize: '16px' }} />,
            status: 'Visit us',
            value1: 'Flagship Store',
            value2: 'Thamel Kathmandu, 44600',

        },
    ]


    return (
        <>
            <div className='md:mt-28 md:px-25 md:py-15 py-3 w-full flex flex-col gap-y-5 mt-40 p-2'>
                <div className='md:w-fit md:mx-auto flex flex-col gap-y-2 md:p-5'>
                    <h1 className='text-[#F9C301] font-bold text-3xl'>Contact Us</h1>
                    <div className='grid md:grid-cols-4 gap-3 grid-cols-2 p-2 w-full'>
                        {
                            data.map((item, index) => <ContactCard data={item} key={index} />)
                        }
                    </div>
                </div>

                <div className='flex flex-col items-center justify-center gap-y-3 p-3'>
                    <div className={`flex gap-y-2 flex-col items-center md:py-8 py-5 md:px-8 px-4`}>
                        <h1 className='text-[#303030] font-bold text-[30px]'>Get in Touch</h1>
                        <p className='text-[#303030] text-[15px] md:px-25  text-center '>Visit Our Authorized Dealers across Nepal to experience our products in person. Our partners offer expert advice, product demonstration and after-sales support</p>
                        <button className='text-[#1e1e1e] text-shadow-xs bg-[#D09200] text-[14px] border-1 border-[#1e1e1e] md:px-8 rounded-sm py-2 px-4 flex items-center '>
                            <span>Contact Us</span>
                            <ArrowForwardOutlinedIcon sx={{ fontSize: '16px' }} />
                        </button>

                    </div>

                    <div className='border border-gray-300 shadow-xs rounded-sm p-5  md:w-[45%] w-full mx-auto'>
                        <form onSubmit={handleContactSubmitForm} className='flex flex-col w-full gap-y-2'>
                            <InputField type='text' label={'Full Name'} name={'fullName'} placeholder={"full name"} value={InputContactDetails.fullName} setState={setInputContactDetails} />
                            <InputField type='number' label={'Contact Number'} name={'contactNumber'} placeholder={"contact Number"} value={InputContactDetails.contactNumber} setState={setInputContactDetails} />
                            <InputField type='text' label={'Email'} name={'email'} placeholder={"Email"} value={InputContactDetails.email} setState={setInputContactDetails} />
                            <TextAreaField type='text' label={'Message'} name={'message'} placeholder={"message"} value={InputContactDetails.message} setState={setInputContactDetails} rowValue={6} />
                            <CustomButton type={'submit'} text={"Submit"} bgColor={'bg-[#F7941D]'} width={'w-full'} pY={'py-2'} borderRadius={'rounded-sm'} fontWeight={'font-medium'}/>
                        </form>
                    </div>

                </div>
            </div>


        </>
    )
}

export default ContactPage



const ContactCard = ({ data }) => {

    return (
        <>
            <div className='w-full  border border-gray-300 shadow-xs rounded-xs flex flex-col items-center justify-center gap-y-2 py-3 p-1 md:p-10'>
                <span className='w-[40px] h-[40px] p-1 flex items-center justify-center rounded-[50px] bg-[#F9C301] text-white'>
                    {data.icon}
                </span>
                <div className='flex flex-col gap-y-1 items-center justify-center  text-[15px] p-1'>
                    <h1 className='font-bold text-[16px] text-center'>{data.status}</h1>
                    <p className='text-[#2D1D18] text-center'>{data.value1}</p>
                    <p className='text-[#2D1D18] text-center'>{data.value2}</p>
                </div>
            </div>
        </>
    )
}