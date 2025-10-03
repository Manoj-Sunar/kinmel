import React from 'react';
import LinkedInIcon from '@mui/icons-material/LinkedIn';
import XIcon from '@mui/icons-material/X';
import YouTubeIcon from '@mui/icons-material/YouTube';
import InstagramIcon from '@mui/icons-material/Instagram';
import LocationOnIcon from '@mui/icons-material/LocationOn';
import LocalPhoneIcon from '@mui/icons-material/LocalPhone';
import EmailOutlinedIcon from '@mui/icons-material/EmailOutlined';

const Footer = () => {
    return (
        <div className='bg-[#F7941D] md:px-25 md:py-20 py-10 flex flex-col md:flex-row px-5 md:gap-x-15 gap-y-10'>
            <div className='md:w-[20%] flex flex-col gap-y-3'>
                <img src="/logo/logo.png" alt="" className='w-[40px] h-[40px]' />
                <p className='text-[#303030] text-[14px]'>Subscribe To Our Newsletter for exclusive deals, adventure tips and new products alerts</p>
                <div className='text-[#303030]  flex gap-x-2'>
                    <a href="http://www.twitter.com">
                        <XIcon sx={{fontSize:'20px'}}/>
                    </a>
                    <a href="http://www.instagram.com">
                        <InstagramIcon sx={{fontSize:'20px'}}/>
                    </a>
                    <a href="http://www.youtube.com">
                        <YouTubeIcon sx={{fontSize:'20px'}}/>
                    </a>
                    <a href="http://www.linkedin.com">
                        <LinkedInIcon sx={{fontSize:'20px'}}/>
                    </a>
                </div>
            </div>
            <div className='flex md:gap-x-30 gap-10 flex-wrap md:flex-nowrap'>
                <div className='text-[#303030] flex flex-col gap-y-2 text-[14px]  px-1'>
                    <h1 className='font-bold md:text-[14px] '>Quick Links</h1>
                    <div className='flex flex-col text-[14px] gap-y-1'>
                        <a href="">Shops</a>
                        <a href="">New Arriavals</a>
                        <a href="">Blogs</a>
                        <a href="">Best Sellers</a>
                        <a href="">About US</a>
                        <a href="">Contact US</a>
                        <a href="">Authors Delears</a>
                    </div>
                </div>
                <div className='text-[#303030] flex flex-col gap-y-2 text-[14px]  px-1'>
                    <h1 className='font-bold md:text-[14px]'>Customers Services</h1>
                    <div className='flex flex-col text-[14px] gap-y-1'>
                        <a href="">FAQ</a>
                        <a href="">Shipping & Delivery</a>
                        <a href="">Returns and Exgcanges</a>
                        <a href="">Track your Order</a>
                        <a href="">Warranrty Information</a>
                        <a href="">Privacy Policy</a>
                    </div>
                </div>
                <div className='text-[#303030] flex flex-col gap-y-2 text-[14px]'>
                    <h1 className='font-bold md:text-[14px]'>Contact Us</h1>
                    <div className='flex flex-col text-[14px] gap-y-3'>
                        <a href="" className='flex items-center gap-x-2'>
                            <LocationOnIcon/>
                            <span>123 Adventure Street, Kathmandu Nepal</span>
                        </a>
                        <a href="" className='flex items-center gap-x-2'>
                            <LocalPhoneIcon/>
                            <span>+977 9812345670</span>
                        </a>
                        <a href="" className='flex items-center gap-x-2'>
                            <EmailOutlinedIcon/>
                            <span>info@gekogears.com</span>
                        </a>
                        
                    </div>
                </div>
            </div>
           
        </div>
    )
}

export default Footer