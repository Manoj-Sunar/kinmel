import React, { useContext, useState } from 'react'
import { Outlet } from 'react-router-dom'
import AdminSideBar from '../AdminComponents/AdminSideBar'

import AdminNavbar from '../AdminComponents/AdminNavbar'
import { Context } from '../../StateManagement/ContextAPI'
import { TopNavbar } from '../../Components/Navbar'

const Admin = () => {
    const { modalOpen, setModalOpen } = useContext(Context);
const [showMobileMenu, setShowMobileMenu] = useState(false);

    return (
        <div className='flex  flex-col bg-[#f5f5f5] relative '>
            <div className=' fixed top-0 left-0 z-999999 w-full'>
                <TopNavbar  />
            </div>
            <div className='flex'>

                <div className=' h-screen md:w-[250px]'>
                    <AdminSideBar showMobileMenu={showMobileMenu} setShowMobileMenu={setShowMobileMenu}/>


                </div>
                <div className='md:w-[calc(100vw-250px)] md:ml-auto w-full  overflow-x-hidden'>
                    <AdminNavbar showMobileMenu={showMobileMenu} setShowMobileMenu={ setShowMobileMenu}/>
                    <Outlet/>
                </div>

            </div>


            {
                modalOpen && <div className='absolute top-0 left-0 w-full h-full bg-gray-900 transition-all duration-300 opacity-90 z-99999'>
                </div>
            }

        </div>
    )
}

export default Admin