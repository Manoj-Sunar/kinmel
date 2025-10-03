import React, {useState } from 'react'
import InputField from '../Components/TextFieldComponent/InputField'

import { Link, useNavigate } from 'react-router-dom';
import CustomButton from '../Components/Buttons/CustomButton';


const Login = () => {
    
    const navigation=useNavigate();
    const [userLoginInput, setUserLoginInput] = useState({
        email: '',
        password: '',
        remember: false,
    });

    const handleLoginForm = (e) => {
        e.preventDefault();
        navigation("/"); 
       
    }


    return (
        <div className='md:mt-28 md:px-25 mt-40 md:py-20 flex flex-col md:flex-row px-5 py-10 gap-y-10'>
            <div className='flex flex-col items-start md:border-r md:border-gray-200 md:w-[50%] gap-y-2 md:p-10'>
                <h1 className='text-[#000000] font-medium text-3xl'>Login</h1>
                <form onSubmit={handleLoginForm} className='w-full flex flex-col justify-center gap-y-3'>
                    <InputField label={"Email"} name={'email'} value={userLoginInput.email} placeholder={'Email'} setState={setUserLoginInput} />
                    <InputField label={"Password"} name={'password'} value={userLoginInput.password} placeholder={'Password'} setState={setUserLoginInput} />

                    <div className='flex items-center justify-between'>
                        <div className={`flex items-center gap-2`}>
                            <input type="checkbox" className='cursor-pointer  border' onChange={(e) => setUserLoginInput(prev => ({
                                ...prev,
                                remember: e.target.checked,
                            }))} />
                            <span className='text-[#1E1E1E]'>Remember me</span>
                        </div>
                        <p className='text-[#1E1E1E]'>Forgot Password ?</p>
                    </div>

                    <CustomButton type={'Submit'} text={'Login'} bgColor={'bg-[#F7941D]'} pY={'p-2'} pX={'px-3'} borderRadius={'rounded-sm'} width={'w-full'} textColor={'text-[#1e1e1e] font-medium'}/>
                </form>
            </div>



            <div className='flex   md:border-l md:border-gray-200 border md:w-[400px]  '>
                <img src="/login.jpg" alt="" className='w-full h-full object-contain' />
            </div>


        </div>
    )
}

export default Login