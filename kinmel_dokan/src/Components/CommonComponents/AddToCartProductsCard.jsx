import { Skeleton } from '@mui/material';
import React, { useState } from 'react'
import ButtonIcon from '../Buttons/ButtonIcon';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import { Link} from 'react-router-dom';

const AddToCartProductsCard = ({addToCart}) => {

   
    const [isImageLoaded, setIsImageLoaded] = useState(false);
    const [value, setValue] = React.useState(2);


    return (
        <div className={`${addToCart?'flex items-center justify-between':'p-3 flex flex-col gap-y-3 bg-gray-10 border border-[#F7941D]'}`}>
            {!isImageLoaded && (
                <>
                    <Skeleton variant="rectangular" width={300} height={310} />
                    <Skeleton animation="wave" />
                    <Skeleton animation={false} />
                </>
            )}

            <div className={` w-[300px] h-[310px] p-2 ${!isImageLoaded ? 'hidden' : ''} `}>
                <img
                    src="https://m.media-amazon.com/images/I/61oqO1AMbdL._AC_UY327_FMwebp_QL65_.jpg"
                    alt="headphones"
                    className='w-full h-full object-contain transition-transform duration-500 ease-in-out hover:scale-110'
                    onLoad={() => setIsImageLoaded(true)}
                    onError={() => setIsImageLoaded(true)} // stop skeleton on error too
                />

            </div>


            <div className='flex flex-col gap-2'>

                <div className='flex flex-col items-center gap-1'>
                    <div className='flex w-full justify-between items-center'>
                        <span>Headphones</span>
                        <span className='text-xl font-medium text-red-500'>Rs 3000</span>
                    </div>
                    <p>culpa qui officia deserunt mollit anim id est laborum.</p>

                </div>

                <Link to={`/category/product-details/1`}>

                    <ButtonIcon type={'button'} label={'Add to Cart'} icon={<ShoppingCartOutlinedIcon sx={{ fontSize: "20px" }} />} bgColor={'bg-[#F7941D]'} pY={'py-1'} pX={'px-3'} borderRadius={'rounded-xs'} width={'w-full'} />
                </Link>


            </div>

        </div>
    )
}

export default AddToCartProductsCard