import { useState } from 'react';
import ProductsCards from '../../Components/CommonComponents/ProductsCards';
import { useLocation } from 'react-router-dom';
import ImageGrid from './ImageGrid';
import DetailsAboutProduct from './DetailsAboutProduct';
import Description from '../../Components/TabMenu/Description';
import Features from '../../Components/TabMenu/Features';
import Specification from '../../Components/TabMenu/Specification';
import DealersTab from '../../Components/TabMenu/DealersTab';
import Reviews from '../../Components/TabMenu/ReviewTab';




const ProductDetails = () => {

  const location = useLocation();
  const path = location.pathname;
  const pathSegments = path.split('/');
  const mainPath = pathSegments[1];




  const [tab, setTab] = useState({
    description: true,
    features: false,
    specification: false,
    Dealers: false,
    review: false,
  });



  const [imgChange, setImgChange] = useState(null);


  const CardData = [
    {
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

    }
  ]





  return (
    <>
      <div className='md:mt-28 md:px-35 md:py-20 flex flex-col md:gap-y-20 px-2 mt-30 py-10'>

        {/* image grid and product details */}

        <div className='flex flex-col md:flex-row gap-x-5 gap-y-8'>
          <ImageGrid
            data={CardData[0].productImage}
            setState={setImgChange}
            imgChange={imgChange || CardData[0].productImage[0]}
          />


          <DetailsAboutProduct productDetailsData={CardData[0]} />
        </div>


        {/* Tabs */}

        <div className='md:flex md:flex-col  w-full mt-5'>
          <div className='flex items-center md:gap-x-10 flex-wrap  gap-5 w-full bg-[#F5F5F5]  text-[15px]'>
            <button className={`cursor-pointer px-3  ${tab.description ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-3`} onClick={() => setTab({
              description: true,
              features: false,
              specification: false,
              Dealers: false,
              review: false,
            })}>Description</button>


            <button className={`cursor-pointer px-3  ${tab.features ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: true,
              specification: false,
              Dealers: false,
              review: false,
            })}>Features</button>


            <button className={`cursor-pointer px-3  ${tab.specification ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: false,
              specification: true,
              Dealers: false,
              review: false,
            })}>Specification</button>


            <button className={`cursor-pointer px-3  ${tab.Dealers ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: false,
              specification: false,
              Dealers: true,
              review: false,
            })}>Dealers</button>


            <button className={`cursor-pointer  px-3 ${tab.review ? 'bg-[#FCF6E6] text-[#E5A000] border-b-2 border-[#e5a000]' : 'text-[#1E1E1E]'}   p-2`} onClick={() => setTab({
              description: false,
              features: false,
              specification: false,
              Dealers: false,
              review: true,
            })}>Review</button>

          </div>

          <div className='mt-5 md:mt-0'>
            {
              tab.description&&<Description/>
            }
            {
              tab.features&&<Features/>
            }
            {
              tab.specification&&<Specification/>
            }
            {
              tab.Dealers&&<DealersTab/>
            }
            {
              tab.review&&<Reviews/>
            }
          </div>


        </div>


        {/* Similar product list */}
        <div className='w-full flex flex-col gap-y-2 mt-5 md:mt-1 py-4 md:p-1'>
          <h1 className='text-[#1E1E1E] font-medium text-lg capitalize'>You May Also Like</h1>
          <div className='grid md:grid-cols-4 grid-cols-1 w-full'>
            {
              [1, 2].map((item, index) => <ProductsCards key={index} />)
            }
          </div>
        </div>

      </div>


    </>
  )
}

export default ProductDetails