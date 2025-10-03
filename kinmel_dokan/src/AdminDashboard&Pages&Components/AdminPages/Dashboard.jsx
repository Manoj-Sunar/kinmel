import React from 'react';
import AttachMoneyOutlinedIcon from '@mui/icons-material/AttachMoneyOutlined';
import TrendingUpOutlinedIcon from '@mui/icons-material/TrendingUpOutlined';
import TrendingDownOutlinedIcon from '@mui/icons-material/TrendingDownOutlined';
import InventoryIcon from '@mui/icons-material/Inventory';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import CommonTable from '../AdminComponents/CommonTable';
import { useLocation } from 'react-router';



const Dashboard = () => {
    const dashboardPage=useLocation();

    const CardsData = [
        {
            name: "Total Earnings",
            Icon: <AttachMoneyOutlinedIcon sx={{ fontSize: '24px' }} />,
            tendingNumber: '+85%',
            growthValue: 'Rs1285',
            lastMonths: 1452,
            currentMonths: 4856,
        },
        {
            name: "Total Orders",
            Icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '24px' }} />,
            tendingNumber: '+85%',
            growthValue: 'Rs1285',
            lastMonths: 1452,
            currentMonths: 4856,
        },
        {
            name: "Total Customers",
            Icon: <PeopleOutlinedIcon sx={{ fontSize: '24px' }} />,
            tendingNumber: '+85%',
            growthValue: 'Rs1285',
            lastMonths: 1452,
            currentMonths: 485,
        },
        {
            name: "Products",
            Icon: <InventoryIcon sx={{ fontSize: '24px' }} />,
            tendingNumber: '+85%',
            growthValue: 'Rs1285',
            lastMonths: 1452,
            currentMonths: 4856,
        },

    ];

    const  RecentOrders=[
        {
            id:1,
            pid:'001',
            Pname:'Pants',
            CustomerName:'John Doe',
            orderDate:'2082/01/14',
            price:'Rs 5000',
            status:'processing'

        },
        {
            id:1,
            pid:'002',
            Pname:'Jacket',
            CustomerName:'Hary',
            orderDate:'2082/01/14',
            price:'Rs 5000',
            status:'processing'

        },
    ];


    const Column={
        column1:'id',
        column2:'pid',
        column3:'Product Name',
        column4:'Customer Name',
        column5:'Order Date',
        column6:'price',
        column7:'Status',

    }





    return (
        <div className='md:mt-[158px] mt-[200px] md:w-[calc(100vw-250px)] md:p-10 p-2 flex flex-col gap-y-10'>
            <div className='flex flex-col md:flex-row gap-x-6 gap-y-10'>
                <div className='flex flex-col gap-y-3 md:w-[50%] w-full'>
                    {
                        CardsData.map((item, index) => <DashboardCards data={item} key={index} />)
                    }
                </div>
                <TopSalesLocation />
            </div>
            <div className=' flex flex-col gap-y-4 py-4'>
                <h1 className='text-[#1e1e1e] text-2xl text-shadow-2xs font-bold'>Recent Orders</h1>
                <CommonTable data={RecentOrders} column={Column} path={dashboardPage.pathname}/>
            </div>

        </div>
    )
}

export default Dashboard



const DashboardCards = ({ data }) => {

    return (
        <>
            <div className='md:w-[100%] flex justify-between items-center md:px-3 p-5 border border-gray-300 shadow-xs rounded-sm'>
                <div className='flex items-start flex-col p-2 gap-y-2'>
                    <span className='text-sm font-semibold text-[#1e1e1e] text-shadow-xs'>{data.name}</span>
                    <p className='text-4xl font-bold text-[#1e1e1e]'>{data.growthValue}</p>
                    <div className='flex items-center gap-x-2 '>
                        <div className={`${data.currentMonths > data.lastMonths ? 'bg-[#CFF7D3] text-[#767676]' : 'bg-[#FCB3AD] text-[#767676]'} md:px-5 px-3 py-1`}>
                            {
                                data.currentMonths > data.lastMonths ? <TrendingUpOutlinedIcon sx={{ fontSize: '16px' }} /> : <TrendingDownOutlinedIcon sx={{ fontSize: '16px' }} />
                            }
                            <span>{data.tendingNumber}</span>
                        </div>
                        <span className='text-[#767676]'>than the last month</span>
                    </div>

                </div>

                <span className='w-[50px] text-[#1e1e1e] text-shadow-xs h-[50px] p-1 flex items-center justify-center rounded-[50px] bg-[#F9C301] shadow-xs'>
                    {
                        data.Icon
                    }
                </span>
            </div>

        </>
    )
}


export const TopSalesLocation = ({ data }) => {

    return (
        <>
            <div className='md:w-[50%] border border-gray-300 flex flex-col gap-y-3 rounded-sm shadow-xs py-5 px-3'>
                <h1 className='text-2xl font-bold text-shadow-xs text-[#1e1e1e'>Top Sales Location</h1>

                <div className='flex flex-col gap-y-4'>
                    {
                        [1, 2, 3, 4].map((item) => <div className='flex items-center  md:gap-x-50 gap-x-15 w-full  p-2 border-b-2 border-gray-300 '>
                            <span className='text-md text-[#1e1e1e] text-shadow-2xs'>Location {item + 1}</span>
                            <h1 className='text-[#1e1e1e] text-shadow-2xs font-semibold text-lg'>Rs 45000</h1>
                        </div>)
                    }
                </div>

            </div>
        </>

    )
}