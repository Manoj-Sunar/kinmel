import React from 'react'
import SearchIcon from '@mui/icons-material/Search';
import MenuIcon from '@mui/icons-material/Menu';
import FormatAlignLeftOutlinedIcon from '@mui/icons-material/FormatAlignLeftOutlined';
import ChatBubbleOutlineIcon from '@mui/icons-material/ChatBubbleOutline';
import OpenInFullIcon from '@mui/icons-material/OpenInFull';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { Avatar } from '@mui/material';

const AdminNavbar = ({showMobileMenu,setShowMobileMenu}) => {


    return (
        <div className={`md:h-50px] md:w-[calc(100vw-250px)] w-full bg-[#000]  fixed md:top-[87px] top-[51.5px] md:right-0 z-99999 md:z-9999 left-0 md:left-auto gap-x-3   flex items-center md:justify-between py-8    md:pr-5 md:px-15`}>

            <div className='flex items-center px-1'>
                <div className='hidden md:block'>
                    <FormatAlignLeftOutlinedIcon sx={{ color: '#fff' }} className='text-2xl'/>
                </div>
                <div className='md:hidden' onClick={()=>setShowMobileMenu(true)}>
                    <MenuIcon sx={{ color: '#fff' }} className='text-2xl'/>
                </div>
            </div>

            <div className='flex md:gap-x-6 gap-x-2 items-center  '>
                <div className='flex  border-1 border-[#FCF6E6] bg-[#fff] rounded-sm items-center justify-center gap-x-1'>
                    <input type="text" name="search" className=' outline-none p-2 text-gray-700 text-[12px]' />
                    <SearchIcon sx={{ fontSize: '20px' }} className='text-gray-800 mr-2' />
                </div>
                <ChatBubbleOutlineIcon sx={{ fontSize: '20px', color: '#fff' }} />
                <OpenInFullIcon sx={{ fontSize: '20px', color: '#fff' }} />
                <div className='flex items-center'>
                    <Avatar />
                    <KeyboardArrowDownIcon sx={{ fontSize: '20px', color: '#fff' }} />
                </div>


            </div>

        </div>
    )
}

export default AdminNavbar