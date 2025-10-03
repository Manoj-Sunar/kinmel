import { Skeleton } from '@mui/material';
import React, { useState } from 'react'
import AddIcon from '@mui/icons-material/Add';
import RemoveIcon from '@mui/icons-material/Remove';
import Sizes from '../Buttons/Sizes';
import Colors from '../Buttons/Colors';

const CartItemsCard = ({ cartItems }) => {


    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [value, setValue] = React.useState(2);


    return (
        <div className={` p-1 flex  gap-x-3 rounded-sm shadow-xs bg-white`}>
            {!isImageLoaded && (
                <>
                    <Skeleton variant="rectangular" width={300} height={310} />
                    <Skeleton animation="wave" />
                    <Skeleton animation={false} />
                </>
            )}

            <div className={` w-[200px] h-[180px] p-1 ${!isImageLoaded ? 'hidden' : ''} `}>
                <img
                    src={cartItems.productImage[0]}
                    alt="headphones"
                    className='w-full h-full object-contain transition-transform duration-500 ease-in-out hover:scale-110'
                    onLoad={() => setIsImageLoaded(true)}
                    onError={() => setIsImageLoaded(true)} // stop skeleton on error too
                />

            </div>


            <div className='flex flex-col gap-2  w-full p-2'>

                <div className='flex flex-col  gap-y-3'>
                    <div className='flex w-full justify-between items-center'>
                        <span>Headphones</span>
                        <span className='text-xl font-medium text-red-500'>Rs 3000</span>
                    </div>
                    <div className='flex flex-col gap-y-1'>
                        <span>Sizes</span>
                        <div className='flex gap-x-1'>
                            {
                                cartItems.sizes?.map((sizes, index) => <Sizes sizes={sizes} productId={cartItems.id} key={index} />)
                            }
                        </div>
                    </div>

                    <div className='flex flex-col gap-y-1'>
                        <span>Colors</span>
                        <div className='flex gap-x-1'>
                            {
                                cartItems.colors?.map((colors, index) => <Colors colors={colors} productId={cartItems.id} key={index} width={'w-4'} height={'h-4'} />)
                            }
                        </div>
                    </div>
                    <div className='flex gap-x-2 items-center  p-1 w-fit'>
                        <button className='p-2 w-7 h-7 border cursor-pointer border-gray-200 rounded-xs text-center flex items-center justify-center'> <RemoveIcon sx={{fontSize:'16px'}} className='text-gray-600'/> </button>
                        <span className='text-gray-600 font-medium'>2</span>
                        <button className='p-2 w-7 h-7 border cursor-pointer border-gray-200 rounded-xs text-center flex items-center justify-center'> <AddIcon sx={{fontSize:'16px'}} className='text-gray-600'/> </button>
                    </div>

                </div>




            </div>

        </div>
    )
}

export default CartItemsCard




