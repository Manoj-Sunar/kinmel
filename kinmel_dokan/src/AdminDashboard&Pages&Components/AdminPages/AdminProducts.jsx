
import { Link } from 'react-router-dom';
import ProductsCards from '../../Components/CommonComponents/ProductsCards';
import CustomButton from '../../Components/Buttons/CustomButton';
import AddToCartProductsCard from '../../Components/CommonComponents/AddToCartProductsCard';


const AdminProducts = () => {
 const CardData = [
        {
            id: 1,
            colors: ["yellow", "black", "red", "green"],
            id: 1746020504484,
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
            id: 2,
            colors: ["yellow", "black", "red", "green"],
            id: 1746020504484,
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
            id: 3,
            colors: ["yellow", "black", "red", "green"],
            id: 1746020504484,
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
            id: 3,
            colors: ["yellow", "black", "red", "green"],
            id: 1746020504484,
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
    <div className='md:mt-[180px] mt-50 md:p-10 p-1  overflow-x-hidden flex flex-col md:gap-y-10 gap-y-5 w-full'>
      <div className='flex justify-between px-2'>
        <h1 className='text-2xl font-bold text-shadow-2xs text-[#1e1e1e]'>All Products</h1>
        <Link to={`/admin/addproduct`}>

          <CustomButton type={'button'} text={'Add Products'} bgColor={'bg-[#F9C301]'} textColor={'text-[#1e1e1e]'} borderColor={'border-[#1e1e1e]'} width={'w-[130px]'} borderRadius={'rounded-sm'} fontWeight={'font-medium'} pY={'py-2'}/>
        </Link>
      </div>

      <div className='flex flex-col gap-y-1 md:w-fit w-full'>


        <div className='grid md:grid-cols-4 grid-cols-2'>
          {
            CardData?.map((item, id) => <AddToCartProductsCard key={id} />)
          }
        </div>

      
      </div>
    </div>
  )
}

export default AdminProducts