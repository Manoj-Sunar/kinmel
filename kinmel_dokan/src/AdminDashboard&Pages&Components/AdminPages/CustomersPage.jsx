import React, { useContext } from 'react'
import { useLocation } from 'react-router'
import AdminHeader from '../AdminComponents/AdminHeader';
import CommonTable from '../AdminComponents/CommonTable';
import { Context } from '../../StateManagement/ContextAPI';
import AddCustomerModal from '../Modals/AddCustomerModal';

const CustomersPage = () => {


  const { modalOpen } = useContext(Context);

  const location = useLocation();

  const column = {
    column1: 'ID',
    column2: 'Customer Name',
    column3: "Email",
    column4: 'Status',
    column5: 'Action',
  }

  const customerData = [
    {
      id: 1,
      customerName: 'John Doe',
      email: "john@gmail.com",
      status: 'active',

    },
    {
      id: 2,
      customerName: 'John Doe',
      email: "john@gmail.com",
      status: 'inactive',

    },
    {
      id: 3,
      customerName: 'John Doe',
      email: "john@gmail.com",
      status: 'active',

    },
    {
      id: 4,
      customerName: 'John Doe',
      email: "john@gmail.com",
      status: 'inactive',

    },
  ]

  return (
    <div className='md:mt-[128px] mt-[180px] md:p-10 flex flex-col gap-y-4'>
      <AdminHeader headerTitle={'All Customers'} buttonText={"Add Customers"} />

      <div>
        <CommonTable column={column} data={customerData} path={location.pathname} />
      </div>


      {
           modalOpen&&<AddCustomerModal/>
      }
    </div>
  )
}

export default CustomersPage