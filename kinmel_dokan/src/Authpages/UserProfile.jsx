import { useState } from 'react'

import CustomerProfile from '../Components/UserProfileComponents/CustomerProfile';
import Addressed from '../Components/UserProfileComponents/Addressed';
import MyPaymentOptions from '../Components/UserProfileComponents/MyPaymentOptions';
import MyOrders from '../Components/UserProfileComponents/MyOrders';
import MyWishList from '../Components/UserProfileComponents/MyWishList';



const UserProfile = () => {
    const [showSidebar, setShowSidebar] = useState(false);
    const [userProfileState, setUserProfileState] = useState({
        profile: true,
        address: false,
        paymentOptions: false,
        Orders: false,
        Wishlist: false,
    });




    return (
        <div className='md:mt-28 mt-30 md:p-15  flex md:gap-x-20 w-full bg-[#f5f5f5]  '>

            {/*sidebar container for Dekstop View  */}
            <div className='md:w-[240px] hidden   py-8 md:px-4 shadow-sm rounded-sm border border-gray-200   md:flex flex-col gap-y-2'>
                <div className='flex items-center justify-start gap-x-1'>
                    <span className='text-[#1e1e1e] text-[14px]'>Home</span>
                    <span className='text-[#1e1e1e] text-[14px]'>/</span>
                    <span className='text-[#1e1e1e] font-medium text-[14px]'>My Account</span>
                </div>
                <div className='w-full flex flex-col  gap-y-2'>
                    <h1 className='font-semibold text-md text-[16px] text-[#1E1E1E]'>Manage My Account</h1>
                    <div className='flex justify-start flex-col gap-y-5'>

                        <button className={`p-2 cursor-pointer text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.profile ? 'bg-[#F9C301] font-medium' : 'text-[#303030]'}`} onClick={() => setUserProfileState({
                            profile: true,
                            address: false,
                            paymentOptions: false,
                            Orders: false,
                            Wishlist: false,
                        })}>My Profile</button>


                        <button className={` cursor-pointer  text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.address ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({
                            profile: false,
                            address: true,
                            paymentOptions: false,
                            Orders: false,
                            Wishlist: false,
                        })}>Address Book</button>

                        <button className={` cursor-pointer text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.paymentOptions ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({
                            profile: false,
                            address: false,
                            paymentOptions: true,
                            Orders: false,
                            Wishlist: false,
                        })}>My Payment Options</button>

                        <button className={` cursor-pointer text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.Orders ? 'font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({
                            profile: false,
                            address: false,
                            paymentOptions: false,
                            Orders: true,
                            Wishlist: false,
                        })}>My Orders</button>

                        <button className={` cursor-pointer text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.Orders ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({
                            profile: false,
                            address: false,
                            paymentOptions: false,
                            Orders: true,
                            Wishlist: false,
                        })}>Orders</button>

                        <button className={` cursor-pointer text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.return ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`}>Return</button>

                        <button className={` cursor-pointer text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.cancell ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`}>Cancellations</button>

                        <button className={` cursor-pointer text-[16px] text-start px-2 font-semibold  w-full ${userProfileState.Wishlist ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({
                            profile: false,
                            address: false,
                            paymentOptions: false,
                            Orders: false,
                            Wishlist: true,
                        })}>My Whishlist</button>

                    </div>
                </div>
            </div>

            {/* mobile view */}
            <button
                onClick={() => setShowSidebar(prev => !prev)}
                className="fixed top-1/2 left-0 z-88880 p-2 bg-[#F9C301] rounded-r-md md:hidden"
            >
                <span className="text-black text-lg">&#x25B6;</span> {/* Right-pointing triangle */}
            </button>

            {/* Sidebar Container for mobile view*/}
            <div className={`z-8888 md:hidden  transition-transform duration-300 ease-in-out md:relative md:translate-x-0 fixed  top-0 left-0 h-full md:h-auto w-[80%] max-w-[250px] md:w-[210px] bg-white shadow-lg border border-gray-200 rounded-sm py-8 px-4 md:px-4 flex flex-col gap-y-2 ${showSidebar ? 'translate-x-0' : '-translate-x-full'}`}>

                <div className='flex items-center justify-start gap-x-1 px-4 md:px-0'>
                    <span className='text-[#1e1e1e] text-[14px]'>Home</span>
                    <span className='text-[#1e1e1e] text-[14px]'>/</span>
                    <span className='text-[#1e1e1e] font-medium text-[14px]'>My Account</span>
                </div>

                <div className='w-full flex flex-col gap-y-2 px-4 md:px-0'>
                    <h1 className='font-semibold text-md text-[16px] text-[#1E1E1E]'>Manage My Account</h1>

                    <div className='flex justify-start flex-col gap-y-5'>
                        <button className={`p-2 cursor-pointer text-[16px] text-start px-2 font-semibold w-full ${userProfileState.profile ? 'bg-[#F9C301] font-medium' : 'text-[#303030]'}`} onClick={() => setUserProfileState({ profile: true, address: false, paymentOptions: false, Orders: false, Wishlist: false })}>My Profile</button>

                        <button className={`cursor-pointer text-[16px] text-start px-2 font-semibold w-full ${userProfileState.address ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({ profile: false, address: true, paymentOptions: false, Orders: false, Wishlist: false })}>Address Book</button>

                        <button className={`cursor-pointer text-[16px] text-start px-2 font-semibold w-full ${userProfileState.paymentOptions ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({ profile: false, address: false, paymentOptions: true, Orders: false, Wishlist: false })}>My Payment Options</button>

                        <button className={`cursor-pointer text-[16px] text-start px-2 font-semibold w-full ${userProfileState.Orders ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({ profile: false, address: false, paymentOptions: false, Orders: true, Wishlist: false })}>My Orders</button>

                        <button className={`cursor-pointer text-[16px] text-start px-2 font-semibold w-full ${userProfileState.return ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`}>Return</button>

                        <button className={`cursor-pointer text-[16px] text-start px-2 font-semibold w-full ${userProfileState.cancell ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`}>Cancellations</button>

                        <button className={`cursor-pointer text-[16px] text-start px-2 font-semibold w-full ${userProfileState.Wishlist ? 'bg-[#F9C301] font-medium p-2' : 'text-[#303030]'}`} onClick={() => setUserProfileState({ profile: false, address: false, paymentOptions: false, Orders: false, Wishlist: true })}>My Wishlist</button>
                    </div>
                </div>
            </div>



            {
                userProfileState.profile && <CustomerProfile />
            }

            {
                userProfileState.address && <Addressed />
            }
            {
                userProfileState.paymentOptions && <MyPaymentOptions />
            }
            {
                userProfileState.Orders && <MyOrders />
            }
            {
                userProfileState.Wishlist && <MyWishList/>
            }
        </div>
    )
}

export default UserProfile