import React, { useState } from 'react'

import EditIcon from '@mui/icons-material/Edit';
import { Avatar } from '@mui/material';
import LabelInputField from '../TextFieldComponent/LabelInputField';
import CustomButton from '../Buttons/CustomButton';

const MyProfile = ({ profileInputs, setProfileInputs, passwordChange, setPasswordChanges }) => {

   
    const[imgPreview,setImgPreview]=useState("");

    const handleEditProfileFormSubmit = (e) => {
        e.preventDefault();
        console.log(profileInputs);
    }

    const handlePasswordChangeSubmitForm=(e)=>{
        e.preventDefault();
        console.log(passwordChange);
    }

    const handleImageChange=(e)=>{
        const file=e.target.files[0];
        if(file){
            const img=URL.createObjectURL(file);
            setImgPreview(img);
            setProfileInputs(prev=>({
                ...prev,
                profileImg:file,
            }));
        }

       
    }

    return (
        <div className='md:w-[80%] py-5 md:px-7 p-3 flex flex-col gap-y-2 w-full'>
            <div className='bg-white md:p-8 p-5 shodow-sm rounded-sm border border-gray-200 w-full'>
                <h1 className={"text-[#303030] font-bold text-xl"}>Edit your Profile</h1>
                <form className='flex flex-col gap-y-4 my-6 w-full' onSubmit={handleEditProfileFormSubmit}>
                    <div className='flex flex-col gap-y-2'>
                        <div className="relative w-[100px] h-[100px] ">
                            <Avatar sx={{ width: '100%', height: '100%' }} src={imgPreview}/>
                            <div className="absolute bottom-0 right-0  h-[30px] w-[30px] flex items-center justify-center bg-white p-1 rounded-full shadow">
                                <EditIcon style={{ fontSize: 18, }} />
                            </div>

                            <input
                                type="file"
                                accept="image/*"
                                onChange={handleImageChange}
                                className='absolute cursor-pointer  w-[120px] h-[105px] opacity-0 border top-0 left-0 rounded-[50px]'
                            />
                        </div>


                        <div className='flex items-center gap-x-3 flex-col md:flex-row'>
                            <LabelInputField name={'firstName'} label={'First Name'} value={profileInputs.firstName} setState={setProfileInputs} />
                            <LabelInputField name={'lastName'} label={'Last Name'} value={profileInputs.lastName} setState={setProfileInputs} />
                        </div>
                        <div className='flex items-center gap-x-3 flex-col md:flex-row'>
                            <LabelInputField name={'email'} label={'Email'} value={profileInputs.email} setState={setProfileInputs} />
                            <LabelInputField name={'contactNumber'} label={'Contact Number'} value={profileInputs.contactNumber} setState={setProfileInputs} />
                        </div>
                    </div>
                    <CustomButton type={'submit'} text={'Save Changes'} textColor={'text-[#1e1e1e]'} borderRadius={'rounded-sm'} fontWeight={'font-medium'} bgColor={'bg-[#F7941D]'} pX={'px-5'} pY={'py-1'} width={'w-full'}/>
                </form>
            </div>

            <div className='bg-white md:p-8 px-5 py-8 shodow-sm rounded-sm border border-gray-200 '>
                <form className='w-full' onSubmit={handlePasswordChangeSubmitForm}>

                    <h1 className='capitalize text-[#303030] font-semibold text-lg'>Password Changes</h1>
                    <div className='flex flex-col mb-3'>
                        <LabelInputField name={'currentPassword'} label={"Current Password"} value={passwordChange.currentPassword} setState={setPasswordChanges} />
                        <LabelInputField name={'newPassword'} label={"New Password"} value={passwordChange.newPassword} setState={setPasswordChanges} />
                        <LabelInputField name={'confirmPassword'} label={"Confirm Password"} value={passwordChange.confirmPassword} setState={setPasswordChanges} />
                    </div>

                    <CustomButton type={'submit'} text={'Change Password'} textColor={'text-[#1e1e1e]'} width={"w-full"} borderRadius={'rounded-sm'} fontWeight={'font-medium'} bgColor={'bg-[#F7941D]'} pY={'py-1'} />
                </form>
            </div>

        </div>
    )
}

export default MyProfile





