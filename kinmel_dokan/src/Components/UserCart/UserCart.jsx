
import CloseIcon from '@mui/icons-material/Close';



import AddToCartProductsCard from '../CommonComponents/AddToCartProductsCard';
import { Link } from 'react-router-dom';
import CustomButton from '../Buttons/CustomButton';
import CartItemsCard from './CartItemsCard';



const UserCart = ({ setClose }) => {

    const CardData = [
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
        <div className="fixed top-0 right-0 bottom-0 md:w-[500px] w-full  bg-[#F5F5F5] shadow-sm z-[9999] flex flex-col">
            {/* header stays at top */}
            <div className="flex-none flex justify-between items-center p-2 border-b border-gray-400">
                <h1 className="text-[#303030] font-medium text-[24px]">Cart</h1>
                <CloseIcon onClick={() => setClose(false)} className="cursor-pointer" />
            </div>

            {/* scrollable content */}


            {
                <div className='flex flex-col justify-between px-5 md:gap-15   md:h-[650px] w-screen md:w-auto h-screen'>
                    <div className="overflow-y-auto p-2 space-y-5 max-h-[500px] md:max-h-[550px] scrollbar-thin scrollbar-thumb-gray-400">
                        {CardData?.map((item, index) => (
                            <CartItemsCard cartItems={item} key={index} />
                        ))}
                    </div>

                    <div className='flex flex-col justify-between md:gap-3'>
                        <div className='flex border-t border-b border-gray-300 justify-between  p-3 text-[17px]'>
                            <p>Sub Total</p>
                            <span>Rs 15,000</span>
                        </div>

                        <div className='flex items-center justify-center gap-2 flex-col p-3'>
                            <p className='text-[#757575]'>Shipping Costs are calculated during checkout</p>
                            <Link to={'/checkout-page'} className='w-full' onClick={() => setClose(false)}>
                                <CustomButton type={'button'} text={'Checkout'} width={'w-full'} bgColor={'bg-[#f9c301]'} pY={'py-1'} textColor={'#1e1e1e'} borderRadius={'rounded-sm'} color={'text-[#1E1E1E]'} />
                            </Link>
                        </div>

                       

                    </div>
                </div>
            }

        </div>
    );
};

export default UserCart;