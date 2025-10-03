import React, { useState } from 'react'
import { useLocation, useParams } from 'react-router-dom'
import LocationOnOutlinedIcon from '@mui/icons-material/LocationOnOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';



import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CommonTable from '../CommonTable';
import CustomButton from '../../../Components/Buttons/CustomButton';


const OrderDetails = () => {

    const [status, setStatus] = useState({});

    const ChangeStatus = (index) => {
        setStatus(prev => ({
            ...prev,
            [index]: !prev[index],
        }));
    };


    const location = useLocation();
    const { orderId } = useParams();
    const column = {
        column1: 'ID',
        column2: 'Pid',
        column3: 'Product Name',
        column4: 'price',
        column5: 'Quantity',
        column6: 'Total',

    }

    const OrderData = [
        {
            id: '1',
            productId: '1',
            productName: 'Pants',
            price: 500,
            qty: 4,
            total: "2000"


        },
        {
            id: '2',
            productId: '1',
            productName: 'Pants',
            price: 500,
            qty: 4,
            total: "2000"


        },
        {
            id: '3',
            productId: '1',
            productName: 'Pants',
            price: 500,
            qty: 4,
            total: "2000",


        },

    ]

    return (
        <div className='md:mt-[158px] mt-[150px] py-10 md:p-10 px-4 flex flex-col gap-y-2'>
            <h1 className='font-bold text-shadow-2xs text-[#1e1e1e] mb-4 text-2xl'>Order ID :{orderId}</h1>
            <div className='flex flex-col gap-y-5'>
                <div className='flex flex-col md:flex-row w-[100%]  gap-y-3 items-center justify-between'>
                    {
                        [1, 2].map((item, index) => <div key={index} className='bg-white border  border-gray-300 shadow-2xs p-4 md:w-[45%] w-full rounded-sm'>
                            <div className='flex items-center justify-between'>
                                <div className='flex flex-col gap-y-2'>
                                    <h1 className='font-bold text-gray-600 text-2xl'>Customer Info</h1>
                                    <div className='flex flex-col gap-y-2  '>
                                        <p>John Doe</p>
                                        <span>john@gmail.com</span>
                                        <span>+6140985625</span>
                                    </div>
                                </div>
                                <span className='p-2 w-[60px] h-[60px] flex items-center justify-center rounded-[50px] bg-[#F9C301]'>
                                    <LocationOnOutlinedIcon sx={{ fontSize: '30px', color: '#1e1e1e' }} />
                                </span>
                            </div>
                        </div>)
                    }
                </div>


                <div className='bg-white py-6 md:px-8 shadow-xs border border-gray-200'>
                    <CommonTable data={OrderData} column={column} path={location.pathname} />
                    <div className=' pr-10'>
                        {/* <ProductSubtotal/> */}
                    </div>
                </div>


                <div className='border border-gray-200 bg-[#fff] rounded-sm shadow-2xs p-3 text-sm md:p-8'>
                    <h1 className='text-[#1e1e1e] font-bold text-shadow-2xs text-xl'>Payment Details</h1>
                    <div className='flex flex-col gap-y-4 mt-5'>
                        <p className='flex items-center justify-between md:w-[400px]'>
                            <span className='text-md text-[#1e1e1e] text-shadow-2xs'>Transactions:</span>
                            <span className='text-md text-[#1e1e1e]  text-shadow-2xs'>#VLZ124561278124</span>
                        </p>
                        <p className='flex items-center justify-between md:w-[400px]'>
                            <span className='text-md text-[#1e1e1e] text-shadow-2xs'>Payment Method</span>
                            <span className='text-md text-[#1e1e1e]  text-shadow-2xs'>Debit Card</span>
                        </p>
                        <p className='flex items-center justify-between md:w-[400px]'>
                            <span className='text-md text-[#1e1e1e] text-shadow-2xs'>Card Number</span>
                            <span className='text-md text-[#1e1e1e] text-shadow-2xs'>XXXX XXXX XXXX 3028</span>
                        </p>
                        <p className='flex items-center justify-between md:w-[400px]'>
                            <span className='text-md text-[#1e1e1e] text-shadow-2xs'>Card Holder Name</span>
                            <span className='text-md text-[#1e1e1e] text-shadow-2xs'>Daniel Gonzalez</span>
                        </p>
                        <p className='flex items-center justify-between md:w-[400px]'>
                            <span className='text-md text-[#1e1e1e]  text-shadow-2xs'>Total</span>
                            <span className='text-lg text-[#1e1e1e] font-medium text-shadow-2xs'>Rs 20000</span>
                        </p>
                    </div>
                </div>


                <div className='flex flex-col gap-y-15 shadow-2xs bg-white md:p-6 pb-10 p-2'>
                    <div className='flex md:items-center flex-col md:flex-row md:justify-between gap-y-2 '>
                        <h1 className='text-2xl text-[#1e1e1e] font-bold text-shadow-2xs '>Order Status</h1>
                        <div className=' md:w-[450px] flex md:justify-end md:item-end gap-x-2'>
                            <CustomButton type={'button'} text={'Change Address'} width={"w-[150px]"} fontWeight={'font-medium'} borderColor={'border-[#1e1e1e]'} bgColor={'bg-[#FDECB0]'} textColor={'text-[#1e1e1e]'}pY={'py-[5px]'} borderRadius={'rounded-xs'} />
                            <CustomButton type={'button'} text={'Cancel Order'} width={"w-[150px]"} fontWeight={'font-medium'} borderColor={'border-[#1e1e1e]'} bgColor={'bg-red-200'} textColor={'text-red-400'} pY={'py-[5px]'} borderRadius={'rounded-xs'}/>
                        </div>
                    </div>


                    <div className='flex flex-wrap md:justify-around justify-center gap-y-6 gap-x-4'>
                        {
                            ['Order Process', 'Packed', 'Shipped', 'Out Of Delivery', 'Delivered'].map((item, index) => (
                                <div key={index} className='flex flex-col items-center justify-center gap-y-2 min-w-[80px]'>
                                    <CheckCircleIcon
                                        sx={{ cursor: 'pointer',fontSize:'50px' }}
                                        className={`hover:text-[#F9C301] transition-all duration-300 ${status[index] ? 'text-[#F9C301]' : 'text-gray-400'}`}
                                        onClick={() => ChangeStatus(index)}
                                    />
                                    <div className='flex flex-col gap-y-1 items-center text-sm text-center'>
                                        <span className={`text-xs md:text-lg font-medium text-shadow-2xs ${status[index] ? 'text-[#1e1e1e]' : 'text-gray-400'}`}>{item}</span>
                                        <span className={`text-xs md:text-md text-shadow-2xs ${status[index] ? 'text-[#1e1e1e]' : 'text-gray-400'}`}>2025-04-30</span>
                                    </div>
                                </div>
                            ))
                        }
                    </div>

                </div>
            </div>


        </div>
    )
}

export default OrderDetails