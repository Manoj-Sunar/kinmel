
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import CheckOutlinedIcon from '@mui/icons-material/CheckOutlined';
import SearchOutlinedIcon from '@mui/icons-material/SearchOutlined';

import LandingComponent from '../../Components/LandingComponent';
import FiltersComponent from '../../Components/FiltersComponents';
import AddToCartProductsCard from '../../Components/CommonComponents/AddToCartProductsCard';

const ProductPage = () => {



    return (
        <div className='mt-28 flex flex-col md:gap-y-8 gap-y-5  '>
            {
                <LandingComponent />
            }

            <div className='md:px-5 px-5 flex mb-5'>
                <FiltersComponent />


                <div className='flex flex-col gap-y-2  w-full md:px-10'>


                    <div className='  flex-col md:hidden flex'>


                        <div className='flex items-center p-1 gap-x-2'>
                            <span className='p-1 bg-gray-800 text-white items-center flex w-8 h-8 justify-center   px-2 rounded-full shadow-sm'>
                                <TuneOutlinedIcon />
                            </span>
                            <div className='flex border border-gray-400 bg-white items-center rounded-sm shadow-xs w-80 px-1'>
                                <input type="text" className=' p-[5px] w-full border-none outline-none' />
                                <SearchOutlinedIcon sx={{ fontSize: "20px", color: '#353535' }} />
                            </div>
                        </div>


                        <div className="p-1 flex gap-2 overflow-x-auto whitespace-nowrap ">
                            <button className="flex items-center gap-x-1 px-2 py-1 bg-gray-800 text-white rounded-sm shadow-sm">
                                <CheckOutlinedIcon sx={{ fontSize: '18px' }} />
                                <span>New</span>
                            </button>
                            <button className="flex items-center gap-x-1 px-2 py-1 bg-gray-800 text-white rounded-sm shadow-sm">
                                <CheckOutlinedIcon sx={{ fontSize: '18px' }} />
                                <span>Price ascending</span>
                            </button>
                            <button className="flex items-center gap-x-1 px-2 py-1 bg-gray-800 text-white rounded-sm shadow-sm">
                                <CheckOutlinedIcon sx={{ fontSize: '18px' }} />
                                <span>Price descending</span>
                            </button>
                        </div>




                    </div>


                    <div className='py-5  grid md:grid-cols-3 grid-cols-1'>
                        {
                            [1, 2, 3, 4].map((item, id) => <AddToCartProductsCard key={id} />)
                        }
                    </div>




                </div>
            </div>

        </div>
    )
}

export default ProductPage














