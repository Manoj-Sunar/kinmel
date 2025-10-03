import React, { useContext, useState } from 'react'
import { useLocation } from 'react-router';
import CommonTable from '../AdminComponents/CommonTable';
import AdminHeader from '../AdminComponents/AdminHeader';
import { Context } from '../../StateManagement/ContextAPI';
import DelearsModal from '../Modals/DelearsModal';

const AdminDealers = () => {
    const location=useLocation();
    const { modalOpen, setModalOpen } = useContext(Context);

   

    const column = {
       column1: 'ID',
       column2: 'Dealer Name',
       column3:"Email",
       column4: 'Address',
       column5: 'Number',
       column6: 'Action',
   }

   const DealerData=[
    {
        id:1,
        dealerName:"Pascal Doe",
        email:"doe@gmail.com",
        address:"USA",
        number:"+03117896521",
    },
    {
        id:2,
        dealerName:"Pascal Doe",
        email:"doe@gmail.com",
        address:"USA",
        number:"+03117896521",
    },
    {
        id:3,
        dealerName:"Pascal Doe",
        email:"doe@gmail.com",
        address:"USA",
        number:"+03117896521",
    },
   ]


    return (
        <div className='md:mt-[128px] mt-[180px] md:p-10 flex flex-col gap-y-4'>
            <AdminHeader headerTitle={'Dealers'} buttonText={"Add Dealers"} />
            <div>
                   <CommonTable column={column} data={DealerData} path={location.pathname}/>
            </div>
            {
              modalOpen&&<DelearsModal />
            }
        </div>
    )
}

export default AdminDealers