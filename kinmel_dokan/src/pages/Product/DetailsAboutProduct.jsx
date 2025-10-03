import React, { useContext } from 'react';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import ShareIcon from '@mui/icons-material/Share';
import ReplayIcon from '@mui/icons-material/Replay';
import ShieldOutlinedIcon from '@mui/icons-material/ShieldOutlined';



import Colors from '../../Components/Buttons/Colors';
import Sizes from '../../Components/Buttons/Sizes';
import { Context } from '../../StateManagement/ContextAPI';




const DetailsAboutProduct = ({ productDetailsData }) => {

    const { UserAddToCart, setUserAddToCart } = useContext(Context);
    const { selectSizes, selectColor } = useContext(Context);

    console.log(selectSizes, selectColor );

    const AddToCart = () => {


        setUserAddToCart(prevCart => [
            ...prevCart,
            {
                id: productDetailsData?.id,
                productCategory: productDetailsData?.productCategory,
                colors: selectColor[productDetailsData?.id] || [],
                productDescription: productDetailsData?.productDescription,
                productFeatures: productDetailsData?.productFeatures,
                price: productDetailsData?.price,
                productImage: productDetailsData?.productImage,
                productSpecification: productDetailsData?.productSpecification,
                productTitle: productDetailsData?.productTitle,
                sizes: selectSizes[productDetailsData?.id] || [],
            }
        ]);



    }



    return (
        <div className='flex flex-col gap-y-3 p-1 md:px-10'>
            <div className='flex flex-col md:gap-y-2 gap-y-1'>
                <h3 className='text-[#1E1E1E] font-bold text-xl text-shadow-2xs'>{productDetailsData?.productTitle}</h3>
                <h1 className='text-[#E5A000] text-[28px] font-bold'>Rs {productDetailsData?.price}</h1>
                <p className='text-md text-[#757575]'>{productDetailsData?.productDescription}</p>
            </div>
            <div className='flex flex-col text-[15px]'>
                <div className='flex items-center gap-x-5'>
                    <h5 className='text-[#000000] text-md font-medium'>Availability:</h5>
                    <span className='text-[#14AE5C] '>Instock</span>
                </div>
                <div className='flex items-center gap-x-5'>
                    <h5 className='text-[#000000] text-md font-medium'>Category:</h5>
                    <span className='text-[#14AE5C]'>{productDetailsData?.productCategory}</span>
                </div>
            </div>

            <div className='flex flex-col gap-y-3'>
                <div className='flex justify-start items-start gap-y-1 flex-col'>
                    <h5 className=' text-[#000] text-md font-medium'>Color</h5>
                    <div className='flex items-center gap-1'>
                        {
                            productDetailsData?.colors?.map((item, index) => <Colors key={index} colors={item} width={'w-[25px]'} height={"h-[25px]"} productId={productDetailsData?.id} />)
                        }
                    </div>
                </div>
                <div className='flex justify-start items-start gap-y-1 flex-col'>
                    <h5 className='text-md text-[#000] font-medium '>Sizes</h5>
                    <div className='flex items-center gap-1 text-[11px] font-medium text-gray-800'>
                        {
                            productDetailsData?.sizes?.map((item, index) => <Sizes sizes={item} key={index} productId={productDetailsData?.id} />)
                        }
                    </div>
                </div>
            </div>

            <div className='flex gap-x-3 w-full'>
                <button className='flex bg-[#E5A000] items-center gap-1 cursor-pointer rounded-sm text-[#F5F5F5] text-[15px] md:px-8 py-1 px-5' onClick={AddToCart}>
                    <ShoppingCartOutlinedIcon sx={{ fontSize: '16px' }} />
                    <span>Add to Cart</span>
                </button>
                <button className='flex bg-[#FCF6E6] items-center gap-1 cursor-pointer rounded-sm text-[#E5A000] text-[15px] md:px-10 py-1 px-4'>Buy Now</button>
                <button className='flex bg-[#FCF6E6] cursor-pointer items-center gap-1 rounded-sm text-[#E5A000] text-[15px] md:px-2 py-1 px-3'>
                    <ShareIcon sx={{ fontSize: '16px' }} />
                </button>
            </div>

            <div className='text-[#1E1E1E] md:flex md:items-center md:gap-x-5 grid grid-cols-2 gap-3 font-medium'>
                <div className='flex items-center p-1 md:gap-x-1 gap-2'>
                    <ShoppingCartOutlinedIcon sx={{ fontSize: '24px' }} />
                    <span className='text-[15px]'>Free Shipping Over Rs 5,000</span>
                </div>
                <div className='flex items-center p-1 gap-x-1'>
                    <ShieldOutlinedIcon sx={{ fontSize: '24px' }} />
                    <span className='text-[15px]'>1 year warranty</span>
                </div>
                <div className='flex items-center p-1 gap-x-1'>
                    <ReplayIcon sx={{ fontSize: '24px' }} />
                    <span className='text-[15px]'>30 Days return</span>
                </div>

            </div>

        </div>
    )
}

export default DetailsAboutProduct