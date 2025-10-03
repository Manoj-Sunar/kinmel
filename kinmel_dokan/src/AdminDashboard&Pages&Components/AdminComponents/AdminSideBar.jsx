import React, { useState } from 'react';
import {
  HomeOutlined as HomeOutlinedIcon,
  ShoppingCartOutlined as ShoppingCartOutlinedIcon,
  PeopleOutlined as PeopleOutlinedIcon,
  LocalShipping as LocalShippingIcon,
  SupportAgent as SupportAgentIcon,
  KeyboardArrowRight as KeyboardArrowRightIcon,
  KeyboardArrowDown as KeyboardArrowDownIcon,
  Storefront as StorefrontIcon,
  Inventory as InventoryIcon,
  Close as CloseIcon,
} from '@mui/icons-material';
import { Link, useLocation } from 'react-router';
import { Avatar } from '@mui/material';

const AdminSideBar = ({ showMobileMenu, setShowMobileMenu }) => {


  const location = useLocation();
  const pagePath = location.pathname;

  const [openDropdown, setOpenDropdown] = useState(null);

  const toggleDropdown = (name) => {
    setOpenDropdown(openDropdown === name ? null : name);
  };

  const SideBarLink = [
    {
      name: 'Dashboard',
      icon: <HomeOutlinedIcon sx={{ fontSize: '18px' }} />,
      path: '/admin/dashboard'
    },
    {
      name: 'Products',
      icon: <InventoryIcon sx={{ fontSize: '18px' }} />,
      path: '/admin/products',
      submenu: [
        { name: 'All Products', path: '/admin/products' },
        { name: 'Add Product', path: '/admin/products/add' },
      ]
    },

    {
      name: 'Orders',
      icon: <ShoppingCartOutlinedIcon sx={{ fontSize: '18px' }} />,
      path: '/admin/admin-order-page',
      submenu: [
        { name: 'All Orders', path: '/admin/admin-order-page' },
        { name: 'Pending Orders', path: '/admin/admin-order-page/pending' },
      ]
    },

    {
      name: 'Customers',
      icon: <PeopleOutlinedIcon sx={{ fontSize: '18px' }} />,
      path: '/admin/admin-customer-page'
    },

    {
      name: 'Dealers',
      icon: <StorefrontIcon sx={{ fontSize: '18px' }} />,
      path: '/admin/admin-dealer-page',
      submenu: [
        { name: 'All Dealers', path: '/admin/admin-dealer-page' },
        { name: 'Add Dealer', path: '/admin/admin-dealer-page/add' },
      ]
    },

    {
      name: 'Shippings',
      icon: <LocalShippingIcon sx={{ fontSize: '18px' }} />,
      path: '/admin/admin-shippment-page',
      submenu: [
        { name: 'Shipping List', path: '/admin/admin-shippment-page' },
        { name: 'Add Shipping', path: '/admin/admin-shippment-page/add' },
      ]
    },
    {
      name: 'Support',
      icon: <SupportAgentIcon sx={{ fontSize: '18px' }} />,
      path: '/admin/shipping'
    },
  ];



  const renderLinks = (isMobile = false) => (

    <div className='flex flex-col gap-y-4 w-full'>
      
      {SideBarLink.map((item, key) => {
        const isParentActive = pagePath.startsWith(item.path);
        const isDropdown = !!item.submenu;

        return (
          <div key={key}>
            <div
              className={`flex text-[#303030] font-semibold p-1 hover:bg-[#f9c301] transition-all duration-200 items-center justify-between gap-x-2 cursor-pointer ${
                isParentActive ? 'bg-[#F9C301]' : ''
              }`}
              onClick={() => isDropdown ? toggleDropdown(item.name) : isMobile && setShowMobileMenu(false)}
            >
              <div className='flex items-center gap-x-2'>
                {item.icon}
                {isDropdown ? (
                  <span>{item.name}</span>
                ) : (
                  <Link to={item.path}>{item.name}</Link>
                )}
              </div>
              {isDropdown ? (
                openDropdown === item.name ? (
                  <KeyboardArrowDownIcon sx={{ fontSize: '18px' }} />
                ) : (
                  <KeyboardArrowRightIcon sx={{ fontSize: '18px' }} />
                )
              ) : null}
            </div>



            {/* Dropdown submenu */}
            {isDropdown && openDropdown === item.name && (
              <div className="ml-6 mt-2 flex flex-col gap-y-2 transition-all duration-300 ease-in-out">
                {item.submenu.map((sub, i) => {
                  const isSubActive = pagePath === sub.path;
                  return (
                    <Link
                      to={sub.path}
                      key={i}
                      onClick={() => isMobile && setShowMobileMenu(false)}
                      className={`text-sm font-medium px-2 py-1 rounded hover:bg-[#fce892] transition ${
                        isSubActive ? 'bg-[#f9c301]' : ''
                      }`}
                    >
                      {sub.name}
                    </Link>
                  );
                })}
              </div>
            )}
          </div>
        );
      })}

      <div className='flex items-center justify-between text-[md] mt-5'>
        <Link
          to={'/admin/admin-profile-page'}
          onClick={() => isMobile && setShowMobileMenu(false)}
          className='flex justify-between items-center w-full'
        >
          <Avatar />
          <KeyboardArrowRightIcon sx={{ fontSize: '18px', color: '#303030' }} />
        </Link>
      </div>
    </div>
  );





  return (
    <>
      {/* Desktop View */}
      <div className='md:w-[250px] hidden md:flex flex-col gap-y-5 items-center md:py-10 md:pr-5 md:pl-9 fixed top-[63px] h-screen border-[1.5px] shadow-sm bg-[#fff] border-gray-300 left-0 z-99999'>
        <h1 className='p-1 w-full text-[#1E1E1E] text-md font-semibold'>Manage My Account</h1>
        {renderLinks()}
      </div>

      {/* Mobile Overlay */}
      {showMobileMenu && (
        <div
          className="fixed inset-0 bg-black opacity-10 z-[999998]"
          onClick={() => setShowMobileMenu(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <div className={`md:hidden fixed top-0 left-0 w-[80%] h-screen bg-white text-[#1e1e1e] z-[999999] transform transition-transform duration-300 ease-in-out ${showMobileMenu ? 'translate-x-0' : '-translate-x-full'}`}>
        <div className='flex flex-col gap-y-8 py-8 px-4 h-full'>
          <h1 className='p-1 w-full text-[#1E1E1E] text-md font-semibold'>Manage My Account</h1>
          {renderLinks(true)}
        </div>
      </div>
    </>
  );
};

export default AdminSideBar;
