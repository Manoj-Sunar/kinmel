import React from 'react';
import VisibilityOutlinedIcon from '@mui/icons-material/VisibilityOutlined';
import { Link } from 'react-router';
import DeleteOutlinedIcon from '@mui/icons-material/DeleteOutlined';

import EditSquareIcon from '@mui/icons-material/EditSquare';

const CommonTable = ({ column, data, path }) => {

    const orderDetailspath = path?.split('/').slice(0, -1).join('/');


    return (
        <div className="w-full overflow-x-auto">
            <table className="min-w-[700px] w-full whitespace-nowrap text-left rtl:text-right text-gray-600">
                <thead className="text-md capitalize bg-gray-200">
                    <tr>
                        {column.column1 && <th className="px-6 py-3">{column.column1}</th>}
                        {column.column2 && <th className="px-6 py-3">{column.column2}</th>}
                        {column.column3 && <th className="px-6 py-3">{column.column3}</th>}
                        {column.column4 && <th className="px-6 py-3">{column.column4}</th>}
                        {column.column5 && <th className="px-6 py-3">{column.column5}</th>}
                        {column.column6 && <th className="px-6 py-3">{column.column6}</th>}
                        {column.column7 && <th className="px-6 py-3">{column.column7}</th>}
                        {column.column8 && <th className="px-6 py-3">{column.column8}</th>}
                        {column.column9 && <th className="px-6 py-3">{column.column9}</th>}
                    </tr>
                </thead>

                <tbody>


                    {
                        path === '/admin/dashboard' && data.map((item, index) => <tr className='bg-white border-b text-gray-600 border-gray-300' key={index}>

                            <td className='px-6 py-4'>
                                {item.id}
                            </td>
                            <td className='px-6 py-4'>
                                {item.pid}
                            </td>
                            <td className='px-6 py-4'>
                                {item.Pname}

                            </td>
                            <td className='px-6 py-4'>
                                {item.CustomerName}

                            </td>
                            <td className='px-6 py-4'>
                                {item.orderDate}

                            </td>
                            <td className='px-6 py-4'>
                                {item.price}

                            </td>
                            <td className='px-6 py-4'>

                                <span className='bg-[#FFF1C2]  px-2 pb-1 tex-center rounded-xs shadow-xs'>
                                    {item.status}
                                </span>
                            </td>
                        </tr>)
                    }







                    {/* for Order page */}
                    {
                        path === '/admin/admin-order-page' && data.map((item, index) => <tr className='bg-white border-b text-gray-600 border-gray-300' key={index}>
                            {
                                item.id && <td className='px-6 py-4'>
                                    {item.id}
                                </td>
                            }


                            {
                                item.productId && <td className='px-6 py-4'>
                                    {item.productId}
                                </td>
                            }


                            {
                                item.productName && <td className='px-6 py-4'>
                                    {item.productName}

                                </td>
                            }


                            {
                                item.customerName && <td className='px-6 py-4'>
                                    {item.customerName}

                                </td>
                            }


                            {
                                item.orderDate && <td className='px-6 py-4'>
                                    {item.orderDate}

                                </td>
                            }


                            {
                                item.price && <td className='px-6 py-4'>
                                    Rs{item.price}

                                </td>
                            }



                            {
                                item.paymentMethod && <td className='px-6 py-4'>
                                    {item.paymentMethod}

                                </td>
                            }




                            {
                                item.status && <td className='px-6 py-4'>

                                    <span className={`px-3 ${item.status === 'processing' ? 'bg-[#FFF1C2] text-[#BF6A02]' : item.status === 'delivered' ? 'bg-[#CFF7D3] text-[#14AE5C]' : 'bg-[#FDD3D0] text-[#EC221F]'}  px-2 pb-1 tex-center rounded-xs shadow-xs`}>
                                        {item.status}
                                    </span>
                                </td>
                            }



                            {
                                item.icon && <td className='px-6 py-4 flex items-center gap-x-2'>
                                    <Link to={`/admin/admin-order-details/${item.id}`} className='  px-2 pb-1 tex-center rounded-xs shadow-xs cursor-pointer'>
                                        <VisibilityOutlinedIcon sx={{ fontSize: '16px' }} />
                                    </Link>
                                    <span className='  px-2 pb-1 tex-center rounded-xs shadow-xs cursor-pointer'>
                                        {item.icon}
                                    </span>

                                </td>
                            }







                        </tr>)
                    }






                    {/*Here  Order details table data */}

                    {
                        orderDetailspath === '/admin/admin-order-details' && data.map((item, index) => <tr className='bg-white border-b text-gray-600 border-gray-300' key={index}>
                            {
                                item.id && <td className='px-6 py-4'>
                                    {item.id}
                                </td>
                            }


                            {
                                item.productId && <td className='px-6 py-4'>
                                    {item.productId}
                                </td>
                            }


                            {
                                item.productName && <td className='px-6 py-4'>
                                    {item.productName}

                                </td>
                            }





                            {
                                item.price && <td className='px-6 py-4'>
                                    Rs{item.price}

                                </td>
                            }
                            {
                                item.qty && <td className='px-6 py-4'>
                                    {item.qty}

                                </td>
                            }
                            <td className='px-6 py-4'>
                                Rs{item.qty * item.price}

                            </td>


















                        </tr>)
                    }



                    {/* here customer Table  Data */}

                    {
                        path === '/admin/admin-customer-page' && data.map((item, index) => <tr className='bg-white border-b text-gray-600 border-gray-300' key={index}>

                            <td className='px-6 py-4'>
                                {item.id}
                            </td>

                            <td className='px-6 py-4'>
                                {item.customerName}

                            </td>

                            <td className='px-6 py-4'>
                                {item.email}

                            </td>

                            <td className='px-6 py-4'>
                                <span className={`${item.status === 'active' ? 'bg-[#CFF7D3] text-[#14AE5C]' : 'bg-[#FDD3D0] text-[#EC221F]'}  px-3 shadow-2xs pb-1 rounded-xs`}>

                                    {item.status}

                                </span>
                            </td>
                            <td className='px-6 py-4 flex items-center gap-x-1'>
                                <span className='border border-gray-200 cursor-pointer shadow-2xl rounded-xs flex items-center justify-center p-[2px]'>
                                    <EditSquareIcon sx={{ fontSize: "18px" }} className='text-green-500' />
                                </span>
                                <span className='border border-gray-200 cursor-pointer shadow-2xl rounded-xs flex items-center justify-center p-[2px]'>
                                    <DeleteOutlinedIcon sx={{ fontSize: "18px" }} className='text-red-400' />
                                </span>
                            </td>


                        </tr>)
                    }


                    {/* Here Dealers table data */}
                    {
                        path === '/admin/admin-dealer-page' && data.map((item, index) => <tr className='bg-white border-b text-gray-600 border-gray-300' key={index}>

                            <td className='px-6 py-4'>
                                {item.id}
                            </td>

                            <td className='px-6 py-4'>
                                {item.dealerName}

                            </td>

                            <td className='px-6 py-4'>
                                {item.email}

                            </td>

                            <td className='px-6 py-4'>
                                {item.address}
                            </td>
                            <td className='px-6 py-4'>
                                {item.number}
                            </td>
                            <td className='px-6 py-4 flex items-center gap-x-1'>
                                <span className='border border-gray-200 cursor-pointer shadow-2xl rounded-xs flex items-center justify-center p-[2px]'>
                                    <EditSquareIcon sx={{ fontSize: "18px" }} className='text-green-500' />
                                </span>
                                <span className='border border-gray-200 cursor-pointer shadow-2xl rounded-xs flex items-center justify-center p-[2px]'>
                                    <DeleteOutlinedIcon sx={{ fontSize: "18px" }} className='text-red-400' />
                                </span>
                            </td>


                        </tr>)
                    }
                </tbody>

            </table>

        </div>
    )
}

export default CommonTable