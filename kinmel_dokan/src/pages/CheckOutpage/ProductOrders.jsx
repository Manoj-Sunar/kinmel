import React, { useState } from 'react'
import CartItemsCard from '../../Components/UserCart/CartItemsCard';
import ProductSubtotal from '../../Components/ProductSubtotal';



const ProductOrders = () => {
    const [count, setCount] = useState(1);
    const productData = [
        {

            colors: ["yellow", "black", "red", "green"],
            id: 1,
            price: "1250",
            productCategory: "pants",
            productDescription: "This full-sleeve sport inner compression T-shirt is designed to provide support and enhance performance during workouts. Made from a breathable, stretchy material, it offers excellent flexibility and comfort. The round neck design ensures unrestricted movement, making it ideal for various sports and fitness activities",
            productFeatures: "Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear",
            productImage: [
                "https://img.drz.lazcdn.com/static/np/p/62dd76f63bfcdca33dc4c73fc82b922b.jpg_400x400q75.avif",
                "https://img.drz.lazcdn.com/g/kf/S05c8c48354b04aa797b40eb378a9277eO.jpg_400x400q75.avif"
                , "https://img.drz.lazcdn.com/static/np/p/13f1aa528126789f859c243454a6784e.jpg_400x400q75.avif"
                , "https://img.drz.lazcdn.com/static/np/p/77b94b901747d85fecd55dce4a4a04ab.jpg_400x400q75.avif"],
            productSpecification: "Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear",
            productTitle: "For Men - Fashion | Jeans | Baggy Pants ",
            sizes: ["S", "M", "L", "XL", "2XL"],
            stock: "10",

        },
        {

            colors: ["yellow", "black", "red", "green"],
            id: 2,
            price: "1250",
            productCategory: "pants",
            productDescription: "This full-sleeve sport inner compression T-shirt is designed to provide support and enhance performance during workouts. Made from a breathable, stretchy material, it offers excellent flexibility and comfort. The round neck design ensures unrestricted movement, making it ideal for various sports and fitness activities",
            productFeatures: "Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear",
            productImage: [
                "https://m.media-amazon.com/images/G/01/DiscoTec/2024/CategoryFlips/Holiday/CE/EN/Browse/CE_Holiday24_1116_BRS-3UP-TL-DT__1000x1083_EN.jpg",
                "https://m.media-amazon.com/images/G/01/us-manual-merchandising/CE_Holiday24_1133_BRS-6UP-TL-DT__1000x1083_EN.jpg"
                , "https://img.drz.lazcdn.com/static/np/p/13f1aa528126789f859c243454a6784e.jpg_400x400q75.avif"
                , "https://img.drz.lazcdn.com/static/np/p/77b94b901747d85fecd55dce4a4a04ab.jpg_400x400q75.avif"],
            productSpecification: "Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear",
            productTitle: "For Men - Fashion | Jeans | Baggy Pants ",
            sizes: ["S", "M", "L", "XL", "2XL"],
            stock: "10",

        },
        {

            colors: ["yellow", "black", "red", "green"],
            id: 3,
            price: "1250",
            productCategory: "pants",
            productDescription: "This full-sleeve sport inner compression T-shirt is designed to provide support and enhance performance during workouts. Made from a breathable, stretchy material, it offers excellent flexibility and comfort. The round neck design ensures unrestricted movement, making it ideal for various sports and fitness activities",
            productFeatures: "Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear",
            productImage: [
                "https://img.drz.lazcdn.com/static/np/p/62dd76f63bfcdca33dc4c73fc82b922b.jpg_400x400q75.avif",
                "https://img.drz.lazcdn.com/g/kf/S05c8c48354b04aa797b40eb378a9277eO.jpg_400x400q75.avif"
                , "https://img.drz.lazcdn.com/static/np/p/13f1aa528126789f859c243454a6784e.jpg_400x400q75.avif"
                , "https://img.drz.lazcdn.com/static/np/p/77b94b901747d85fecd55dce4a4a04ab.jpg_400x400q75.avif"],
            productSpecification: "Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear Wraon Black Solid Premium Baggy Jeans For Men - Fashion | Jeans | Baggy Pants For Men | Men'S Wear",
            productTitle: "For Men - Fashion | Jeans | Baggy Pants ",
            sizes: ["S", "M", "L", "XL", "2XL"],
            stock: "10",

        },
    ]

    return (
        <div className='py-8 bg-[#f5f5f5] w-full shadow-xs h-[calc(100vh-100px)] flex flex-col'>
            <h1 className='text-2xl text-center font-bold text-[#303030] border-b-1 inset-1 md:border-gray-300 border-gray-400 md:py-2 py-4'>Your Orders</h1>
            <div className='flex-1 overflow-y-auto p-2 space-y-5'>
                {
                    productData.map((item, index) => <CartItemsCard cartItems={item} key={index} />)
                }
            </div>

            <ProductSubtotal/>
        </div>
    )
}

export default ProductOrders