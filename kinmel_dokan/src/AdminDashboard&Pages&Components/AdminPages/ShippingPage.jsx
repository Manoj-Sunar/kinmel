import React, { useContext, useState } from 'react'
import { useLocation } from 'react-router'
import AdminHeader from '../AdminComponents/AdminHeader';
import CommonTable from '../AdminComponents/CommonTable';
import { Context } from '../../StateManagement/ContextAPI';
import DelearsModal from '../Modals/DelearsModal';
import ShippmentsModal from '../Modals/ShippmentsModal';

const ShippingPage = () => {
    const location = useLocation();
    const { modalOpen} = useContext(Context);
  

    const column = {
        column1: 'ID',
        column2: 'Customer',
        column3: 'Shipmments Address',
        column4: 'Order Date',
        column5: 'Delivery Date',
        column6: 'Status',
        column7: 'Action',

    }


    return (
        <div className='md:mt-[128px] mt-[180px] md:p-10 flex flex-col gap-y-5'>
            <AdminHeader headerTitle={'Shippments'} buttonText={'Add Shippment'} />
            <div>
                <CommonTable column={column} path={location.pathname} />
            </div>
            {
               modalOpen&&<ShippmentsModal/>
            }
        </div>
    )
}

export default ShippingPage