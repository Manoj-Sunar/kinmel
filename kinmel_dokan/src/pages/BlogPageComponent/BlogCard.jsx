import { CommomGear } from "./BlogHero"


const BlogCard = () => {
  return (
    <div className='border  border-gray-300 rounded-sm shadow-xs p-3 flex flex-col gap-y-2'>
           <CommomGear gap={'justify-between'}/>
           <div className='flex flex-col md:gap-y-5'>
            <div className='w-full md:h-[350px]'>
                <img src="https://img.freepik.com/free-psd/3d-rendering-ecommerce-background_23-2151386693.jpg?ga=GA1.1.25882623.1743248035&semt=ais_hybrid&w=740" alt="" className='w-full h-full object-cover'/>

            </div>
            <div className='w-full flex gap-x-1 text-[15px] p-1'>
                <h1 className='md:w-[40%] font-medium text-[#1A1A1A] text-[24px] md:px-2'>Winter Campaign : Essentials Tips and Gear</h1>
                <p className='md:w-[55%] hidden md:block text-[#1E1E1E] '>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea </p>
            </div>
           </div>
    </div>
  )
}

export default BlogCard