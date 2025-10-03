import  {  useEffect, useState } from 'react'
import { Slider } from '@mui/material';
import CheckBox from './TextFieldComponent/CheckBoxes';

const FiltersComponent = () => {

   

    //category select
    const [selectedFiltersCategory, setSelectedFiltersCategory] = useState([]);
    const [selectedFilterColors, setSelectedFiltersColors] = useState([]);
    const [selectedFilterSizes, setSelectedFiltersSizes] = useState([]);



    //lowprice
    const [lowPrice, setLowPrice] = useState(null);
    const [highPrice, setHighPrice] = useState(null);



    const [priceValue, setPriceValue] = useState([]);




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

        },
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

        },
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

        },
    ]






    //dynamic category
    //dymic colors
    const [category, setCategory] = useState([]);
    const [color, setColor] = useState([]);
    const [sizes, setSizes] = useState([]);





    useEffect(() => {

        if (CardData?.length) {

            //1. get possible category from products
            const allCategories = CardData?.map(item => item.productCategory);
            const uniqueCategories = [...new Set(allCategories)];
            setCategory(uniqueCategories);

            //get low price from all products
            //2.  Get all prices
            const prices = CardData.map(item => Number(item.price)).filter(p => typeof p === 'number');
            const min = Math.min(...prices);
            const max = Math.max(...prices);


            //set Low price and set High price
            setLowPrice(min);
            setHighPrice(max);
            setPriceValue([min, max]);


            //get all unique  colors from each products colors array
            // 3. Get all unique colors
            const allColors = CardData.flatMap(item => item.colors || []);
            const uniqueColors = [...new Set(allColors)];
            setColor(uniqueColors);


            //4. all sizes
            const allSizes = CardData.flatMap(item => item.sizes || []);
            const uniqueSizes = [...new Set(allSizes)];
            setSizes(uniqueSizes);


        }
    }, []);



    return (
        <div className='md:flex flex-col gap-y-10 shadow-2xs   hidden  p-5 md:px-10'>
            <div className='flex flex-col gap-y-1 '>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Category</h1>
                <div className='flex flex-col gap-y-1'>
                    {
                        category?.map((category, index) => <CheckBox label={category} name={category} selected={selectedFiltersCategory} setSelected={setSelectedFiltersCategory} key={index} />)
                    }

                </div>
            </div>

            <div className='w-[250px] flex flex-col  mt-4'>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Price</h1>
                <Slider
                    getAriaLabel={() => 'Price Range'}
                    value={priceValue}
                    onChange={(e, newValue) => setPriceValue(newValue)}
                    valueLabelDisplay="auto"
                    min={lowPrice}
                    max={highPrice}

                />
            </div>

            <div className='flex flex-col gap-y-1  mt-4'>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Colors</h1>
                <div className='flex flex-col gap-y-1'>
                    {
                        color?.map((color, index) => <CheckBox label={color} name={color} selected={selectedFilterColors} setSelected={setSelectedFiltersColors} key={index} />)
                    }

                </div>
            </div>


            <div className='flex flex-col gap-y-1  mt-4'>
                <h1 className='text-md text-[#1e1e1e] font-medium text-shadow-2xs'>Sizes</h1>
                <div className='flex flex-col gap-y-1'>
                    {
                        sizes?.map((size, index) => <CheckBox label={size} name={size} selected={selectedFilterSizes} setSelected={setSelectedFiltersSizes} key={index} />)
                    }

                </div>
            </div>

        </div>
    )
}

export default FiltersComponent