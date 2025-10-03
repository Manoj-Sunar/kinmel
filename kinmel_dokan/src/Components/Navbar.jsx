import React, { useState } from 'react';

import FavoriteBorderOutlinedIcon from '@mui/icons-material/FavoriteBorderOutlined';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';


import { Badge } from '@mui/material';
import MenuIcon from '@mui/icons-material/Menu';
import CloseIcon from '@mui/icons-material/Close';
import { Link, Outlet } from 'react-router-dom';
import UserCart from './UserCart/UserCart';


const Navbar = () => {
    const [showMobileMenu, setShowMobileMenu] = useState(false);
    const [addToCart,setAddToCart]=useState(false);



    return (
        <div className=' relative'>


            <div className={`md:h-[75px] bg-[#F7941D] flex flex-col fixed top-0 left-0 w-full z-999 `}>

                <TopNavbar />

                <div className={`md:h-[50px] w-full bg-[#000]  flex md:items-center   px-1 py-3 md:px-15`}>
                    {/* Desktop Navigation */}
                    <div className='hidden md:flex text-[#fff] gap-x-5 items-center text-[16px] px-2  w-full justify-between'>
                        <div className='flex text-white gap-x-5 items-center text-[16px] md:px-2'>
                            <Link to={"/"}><li className='list-none cursor-pointer'>Home</li></Link>
                            <Link to={'/about-us-page'}><li className='list-none cursor-pointer'>About</li></Link>
                            <Link to={"/product-page"} className='list-none cursor-pointer'>Products</Link>
                            <Link to={'/dealers-page'} className='list-none cursor-pointer'>Dealers</Link>
                            <Link to={'/blog-page'} className='list-none cursor-pointer'>Blog</Link>
                            <Link to={'/contact-page'} className='list-none cursor-pointer'>Contact</Link>
                        </div>
                    </div>

                    {/* Mobile Navigation - Animated */}
                    <div className={`md:hidden fixed w-screen z-9999 left-0  flex justify-between  bg-black text-white overflow-hidden transition-all duration-300 ${showMobileMenu ? 'max-h-[300px] p-4' : 'max-h-0 p-0'}`}>
                        <div className='flex flex-col gap-y-3'>
                            <Link to={"/"} onClick={() => setShowMobileMenu(false)}><li className='list-none cursor-pointer'>Home</li></Link>
                            <Link to={'/about'} onClick={() => setShowMobileMenu(false)}><li className='list-none cursor-pointer'>About</li></Link>
                            <Link to={"/product-page"} onClick={() => setShowMobileMenu(false)} className='list-none cursor-pointer'>Products</Link>
                            <Link to={'/dealers-page'} onClick={() => setShowMobileMenu(false)} className='list-none cursor-pointer'>Dealers</Link>
                            <Link to={'/blog-page'} onClick={() => setShowMobileMenu(false)} className='list-none cursor-pointer'>Blog</Link>
                            <Link to={'/contact-page'} onClick={() => setShowMobileMenu(false)} className='list-none cursor-pointer'>Contact</Link>
                        </div>
                        <CloseIcon onClick={() => setShowMobileMenu(false)} className="text-white" />
                    </div>


                    <div className='  md:gap-x-6   w-full flex items-center gap-x-2   md:justify-end'>
                        <MenuIcon
                            className='text-white block md:hidden md:opacity-0 cursor-pointer'
                            onClick={() => setShowMobileMenu(prev => !prev)}
                        />
                        <div className='flex  border-1 border-[#FCF6E6] bg-[#fff] rounded-sm items-center justify-center gap-x-1'>
                            <input type="text" name="search" className=' outline-none p-2 text-gray-700 text-[12px]' />
                            <SearchIcon sx={{ fontSize: '20px' }} className='text-gray-800 mr-2' />

                        </div>

                        <div className='flex items-center md:gap-x-5 gap-x-4 text-[#fff] '>
                            <Badge badgeContent={4} color="warning" onClick={()=>setAddToCart(true)}>
                                <ShoppingCartOutlinedIcon className='cursor-pointer' />
                            </Badge>



                            <FavoriteBorderOutlinedIcon className='cursor-pointer ' />
                        </div>
                    </div>

                </div>


            </div>
            <Outlet />

            {
                addToCart && <UserCart setClose={setAddToCart} addToCart={addToCart} />
            }


        </div>
    )
}

export default Navbar




export const TopNavbar = () => {



    return (
        <>
            <div className={` flex items-center justify-between px-2 md:py-2 md:px-0  md:justify-around bg-[#F7941D]   w-full  `}>

                <div className="md:w-[60px] md:h-auto h-[50px]  flex items-center justify-center p-1">
                    <Link to={'/'} className='h-full '>
                        <img src="/logo/logo.png" alt="" className='w-full h-full object-cover' />
                    </Link>
                </div>


                <h2 className='text-[#fff] text-[16px] hidden md:block'>Free  Shipping on order over Rs 10,000 | Use code ADVENTURE for 10% off</h2>


                {
                    <div className='flex gap-x-2 text-[16px]'>
                        <Link to={'/auth/login'} className='bg-[#fff] p-1 rounded-lg text-center cursor-pointer text-[#E5A000] md:w-[85px]'>Login</Link>
                        <Link to={'/auth/register'} className=' p-1 rounded-lg border text-center cursor-pointer border-white-800 md:w-[90px] text-white'>Register</Link>
                    </div>
                }

            </div>
        </>
    )
}