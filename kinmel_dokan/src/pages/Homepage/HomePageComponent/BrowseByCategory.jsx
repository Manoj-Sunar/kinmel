import React, { useState } from 'react';
import SmartphoneIcon from '@mui/icons-material/Smartphone';
import ComputerIcon from '@mui/icons-material/Computer';
import WatchIcon from '@mui/icons-material/Watch';
import HeadphonesIcon from '@mui/icons-material/Headphones';
import VideogameAssetIcon from '@mui/icons-material/VideogameAsset';
import ArrowForwardIcon from '@mui/icons-material/ArrowForward';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import { colors } from '@mui/material';

const BrowseByCategory = () => {

    const [selectedCategory, setSelectedCategory] = useState({});

    const handleSelected = (index) => {
        setSelectedCategory(prev => ({
            [index]: !prev[index],
        }))
    }

    const category = [
        {
            productName: 'Phone',
            icon: <SmartphoneIcon sx={{ fontSize: "45px" }} className='text-gray-800 group-hover:text-white transition-all duration-300 ' />,
        },
        {
            productName: 'Computers',
            icon: <ComputerIcon sx={{ fontSize: "45px" }} className='text-gray-800 group-hover:text-white transition-all duration-300' />,
        },
        {
            productName: 'Smart Watch',
            icon: <WatchIcon sx={{ fontSize: "45px" }} className='text-gray-800 group-hover:text-white transition-all duration-300' />,
        },
        {
            productName: 'Head Phones',
            icon: <HeadphonesIcon sx={{ fontSize: "45px" }} className='text-gray-800 group-hover:text-white transition-all duration-300' />,
        },
        {
            productName: 'Gaming',
            icon: <VideogameAssetIcon sx={{ fontSize: "45px" }} className='text-gray-800 group-hover:text-white transition-all duration-300' />,
        },
    ]

    return (
        <div className='md:py-16 md:px-25 py-10 px-6 flex flex-col gap-5'>
            <div className='flex justify-between items-center'>
                <h1 className='font-bold text-gray-900 text-xl'>Shop By Category</h1>

                <div className='flex items-center justify-center gap-x-2'>
                    <span className='w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center'>
                        <ArrowForwardIcon />
                    </span>

                    <span className='w-10 h-10 rounded-full bg-gray-300 flex items-center justify-center'>
                        <ArrowBackIcon />
                    </span>
                </div>

            </div>


            <div className='grid md:grid-cols-5 gap-6'>
                {
                    category.map((item, index) => {
                        const isSelected = selectedCategory[index];

                        return (
                            <div
                                key={index}
                                className={`group border-2 rounded-xs shadow-xs flex flex-col items-center justify-center gap-y-1 px-2 py-15 md:p-5 md:py-10 
                               hover:bg-[#F7941D] hover:border-transparent transition-all duration-300 ease-in-out cursor-pointer 
                                  ${isSelected ? 'bg-[#F7941D] text-white border-transparent' : 'border-gray-300'}`}
                                onClick={() => handleSelected(index)}
                            >
                                <span
                                    className={`transition-all duration-300 ease-in-out ${isSelected ? 'text-white' : 'text-gray-800'
                                        } group-hover:text-white`}
                                >
                                    {React.cloneElement(item.icon, {
                                        sx: {
                                            fontSize: '45px',
                                            color: `${isSelected ? '#ffff' : ''}`,
                                            transition: 'all 0.3s ease-in-out',
                                        },
                                    })}
                                </span>
                                <span
                                    className={`text-gray-800 group-hover:text-white transition-all duration-300 ease-in-out ${isSelected ? 'text-white' : ''
                                        }`}
                                >
                                    {item.productName}
                                </span>
                            </div>
                        );
                    })
                }



            </div>

        </div>
    )
}

export default BrowseByCategory