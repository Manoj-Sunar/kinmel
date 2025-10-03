
import BlogHero from '../BlogPageComponent/BlogHero';
import BlogShelter from '../BlogPageComponent/BlogShelter';

import SubFooter from '../../Components/CommonComponents/SubFooter';





const Blogpage = () => {



  return (
    <div className='md:mt-[128px] mt-36.5   flex flex-col p-2 '>
      <div className='md:px-25 mb-15 flex flex-col gap-y-10'>
        <BlogHero/>
        <BlogShelter/>
      </div >
    
      <SubFooter/>
    </div>
  )
}

export default Blogpage