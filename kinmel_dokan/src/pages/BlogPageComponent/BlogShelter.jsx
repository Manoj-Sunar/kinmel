import BlogCard from "./BlogCard";


const BlogShelter = () => {
    return (
        <div className='flex w-full flex-col md:flex-row gap-x-5 gap-y-10'>
           
            <div className='w-full grid md:grid-cols-2 gap-5'>
                {
                    [1,2,3].map((item,index)=><BlogCard key={index}/>)
                }
            </div>
        </div>
    )
}

export default BlogShelter