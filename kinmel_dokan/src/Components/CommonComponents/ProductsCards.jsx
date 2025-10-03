import React, { useState } from 'react';
import { Rating, Skeleton } from '@mui/material';
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder';

const ProductsCards = () => {
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [value, setValue] = React.useState(2);

    return (
        <div className='p-3 flex flex-col gap-y-3 bg-gray-10 border border-gray-200 rounded-sm '>
            {!isImageLoaded && (
                <>
                    <Skeleton variant="rectangular" width={300} height={310} />
                    <Skeleton animation="wave" />
                    <Skeleton animation={false} />
                </>
            )}

            <div className={`relative w-full h-[310px] overflow-hidden ${!isImageLoaded ? 'hidden' : ''}`}>
                <img
                    src="https://m.media-amazon.com/images/I/61oqO1AMbdL._AC_UY327_FMwebp_QL65_.jpg"
                    alt="headphones"
                    className='w-full h-full object-contain transition-transform duration-500 ease-in-out hover:scale-110'
                    onLoad={() => setIsImageLoaded(true)}
                    onError={() => setIsImageLoaded(true)}
                />
                <span className='absolute top-1 right-1 w-8 h-8 rounded-full bg-gray-200 p-1 flex items-center justify-center'>
                    <FavoriteBorderIcon sx={{ fontSize: '18px' }} className="cursor-pointer text-gray-600" />
                </span>
            </div>

            <div className='flex flex-col gap-1'>
                <span>Headphones</span>
                <div className='flex items-center gap-2'>
                    <span className='text-xl font-medium text-red-500'>Rs 3000</span>
                    <span className='line-through text-gray-500 text-xl'>Rs 4000</span>
                </div>
                <Rating
                    name="simple-controlled"
                    value={value}
                    onChange={(event, newValue) => {
                        setValue(newValue);
                    }}
                />
            </div>
        </div>
    );
};

export default ProductsCards;
