import { useState } from 'react'
import CartItemsCard from '../UserCart/CartItemsCard'




const MyOrders = () => {
    const [orderStatus, setOrderStatus] = useState({
        toPay: true,
        toShip: false,
        toReceive: false,
        toReview: false,
        toReturnsAndCancellation: false,
    })

    const productData = [
        {
            id: 1,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/jacket1.png",
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },



        {
            id: 6,
            category: 'jacket',
            productName: "Heavy Down Jacket",
            productImage: "/productImages/pant1.png",
            productImageGallery: [],
            colors: ['#5A5A5A', '#FFE8A3', '#02542D', '#522504'],
            sizes: ['S', 'M', 'L', 'XL'],
            description: '',
            price: 'Rs 7500'
        },

    ]



    return (
        <div className='flex flex-col  md:w-[75%]'>

            <div className='border border-gray-200 rounded-md shadow-sm p-8 flex flex-col gap-y-5'>


                <div className='flex flex-col gap-y-2 '>
                    <h1 className='text-xl font-bold text-[#303030]'>My Orders</h1>
                    <div className='flex flex-col gap-y-4'>
                        <div className='flex  justify-between font-semibold bg-gray-100 gap-y-5  text-gray-500'>
                            <button className={` cursor-pointer text-[16px] text-start p-3 w-fit    ${orderStatus.toPay ? 'bg-[#FEF9E6] font-medium' : ''}`} >To Pay</button>

                            <button className={` cursor-pointer  text-[16px] text-start p-3    `} >To Ship</button>

                            <button className={` cursor-pointer text-[16px] text-start p-3    `} >To Receive</button>

                            <button className={` cursor-pointer text-[16px] text-start p-3  `} >To Review</button>

                            <button className={` cursor-pointer text-[16px] text-start p-3   `} >Return & Cancellations</button>
                        </div>


                        <div className='pb-5'>
                            {
                                orderStatus.toPay && <div className='flex flex-col gap-y-2'>
                                    {
                                        productData.map((item, index) => <div key={index} className='border border-gray-300 shadow-xs rounded-md md:w-[400px]'>
                                            <CartItemsCard cartItems={item} key={index}/>
                                        </div>)
                                    }
                                </div>
                            }

                        </div>



                    </div>
                </div>




            </div>
        </div>
    )
}

export default MyOrders