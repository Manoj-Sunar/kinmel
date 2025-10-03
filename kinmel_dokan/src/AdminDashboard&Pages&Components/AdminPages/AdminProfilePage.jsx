import React, { useState } from 'react'
import MyProfile from '../../Components/UserProfile/MyProfile';


const AdminProfilePage = () => {

      const [profileInputs, setProfileInputs] = useState({
            profileImg:"",
            firstName: "",
            lastName: "",
            email: "",
            contactNumber: "",
        });
    
        const [passwordChange,setPasswordChanges]=useState({
            currentPassword: "",
            newPassword: "",
            confirmPassword: "",
        });


  return (
    <div className='md:mt-[128px] mt-[200px]'>
            <MyProfile profileInputs={profileInputs} setProfileInputs={setProfileInputs} passwordChange={passwordChange} setPasswordChanges={setPasswordChanges}/>
    </div>
  )
}

export default AdminProfilePage