import  { useState } from 'react'
import MyProfile from '../UserProfile/MyProfile';



const CustomerProfile = () => {

   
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
       <>
        <div className=' w-full'>
            <MyProfile profileInputs={profileInputs} setProfileInputs={setProfileInputs} passwordChange={passwordChange} setPasswordChanges={setPasswordChanges}/>
    </div>
       </>
    )
}

export default CustomerProfile





