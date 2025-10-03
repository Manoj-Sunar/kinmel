import React, { useContext, useState } from 'react';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';
import { Context } from '../../StateManagement/ContextAPI';
import InputField from '../../Components/TextFieldComponent/InputField';
import CustomButton from '../../Components/Buttons/CustomButton';



const AdminHeader = ({ headerTitle, buttonText }) => {

    const { modalOpen, setModalOpen } = useContext(Context);


    const [search, setSearch] = useState({
        searchBy: ""
    });


    console.log(modalOpen);



    return (
        <div className='flex  md:items-center md:justify-between flex-col gap-y-2 md:flex-row px-2 py-5'>
            <h1 className='md:text-2xl text-xl font-bold text-gray-800 text-shadow-2xs'>{headerTitle}</h1>
            <div className='flex items-center md:w-[85%] w-full  md:justify-end  justify-between md:gap-x-10 p-0'>
                <div className='flex items-center bg-[#fff] md:w-[40%]   h-[45px] text-center border-2 md:pr-2 border-gray-200 shadow-2xs md:justify-between rounded-lg'>
                    <InputField name={'searchBy'} value={search.searchBy} setState={setSearch} placeholder={'search order...'} border={'border-none'}/>
                    <SearchOutlinedIcon sx={{ fontSize: '24px' }} />
                </div>

                <div onClick={()=>setModalOpen(true)}>
                <CustomButton type={'button'} text={buttonText} borderColor={'text-[#1e1e1e]'} borderRadius={'rounded-lg'} textColor={"text-[#1e1e1e]"} fontWeight={'font-medium'} width={"md:w-[150px]"} />
                </div>

            </div>
        </div>
    )
}

export default AdminHeader