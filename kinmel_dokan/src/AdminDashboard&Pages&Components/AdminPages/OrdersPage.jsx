import React, { useContext } from 'react'
import AdminHeader from '../AdminComponents/AdminHeader'
import MoreHorizOutlinedIcon from '@mui/icons-material/MoreHorizOutlined';
import CommonTable from '../AdminComponents/CommonTable';
import { useLocation } from 'react-router';
import { Context } from '../../StateManagement/ContextAPI';
import AddOrderModal from '../Modals/AddOrderModal';

const OrdersPage = () => {

    const orderPage=useLocation();
  const { modalOpen, setModalOpen } = useContext(Context);

    const column = {
        column1: 'ID',
        column2: 'Pid',
        column3: 'Product Name',
        column4: 'Customer Name',
        column5: 'Order Date',
        column6: 'price',
        column7: 'Payment Method',
        column8: 'Status',
        column9: 'Action',
    }
    const OrderData=[
        {
        id:'1',
        productId:'1',
        productName:'Pants',
        customerName:'John Doe',
        orderDate:'2025/04/3',
        price:'Rs 890',
        paymentMethod:'COD',
        status:'processing',
        icon:<MoreHorizOutlinedIcon sx={{fontSize:'18px'}}/>

    },
        {
        id:'2',
        productId:'2',
        productName:'Pants',
        customerName:'John Doe',
        orderDate:'2025/04/3',
        price:'Rs 890',
        paymentMethod:'Visa',
        status:'delivered',
        icon:<MoreHorizOutlinedIcon sx={{fontSize:'18px'}}/>

    },
        {
        id:'3',
        productId:'3',
        productName:'Pants',
        customerName:'John Doe',
        orderDate:'2025/04/3',
        price:'Rs 890',
        paymentMethod:'esewa',
        status:'cancelled',
        icon:<MoreHorizOutlinedIcon sx={{fontSize:'18px'}}/>

    },

]
    return (
        <div className='md:mt-[128px] mt-[180px] my-5  md:p-10 flex flex-col md:gap-y-10 gap-y-3'>
            <AdminHeader headerTitle={"All Orders"} buttonText={"Add Orders"}/>
            <div className=''>
             
             <CommonTable data={OrderData} column={column} path={orderPage.pathname} />
            </div>
            
            {
                modalOpen&&<AddOrderModal/>
            }

        </div>
    )
}

export default OrdersPage