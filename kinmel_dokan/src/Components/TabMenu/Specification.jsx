import FeaturesComponent from "./FeaturesComponent"



const Specification = () => {

    const featuresDetails=[
        {
            category:'Material',
            value:'Regular Fitted with articulated knees',
        },
        {
            category:'Material',
            value:'Regular Fitted with articulated knees',
        },
        {
            category:'Material',
            value:'Regular Fitted with articulated knees',
        },
        {
            category:'Material',
            value:'Regular Fitted with articulated knees',
        },
        
    ]

  return (
    <div className='flex w-full gap-x-8 md:py-8 flex-col md:flex-row'>
        <div className='md:w-[50%] w-full flex flex-col gap-y-6'>
             {
                featuresDetails.map((item,index)=><FeaturesComponent data={item} key={index}/>)
             }
        </div>
        <div className='md:w-[50%] w-full flex flex-col gap-y-6 md:mt-0 mt-6'>
             {
                featuresDetails.map((item,index)=><FeaturesComponent data={item} key={index}/>)
             }
        </div>
    </div>
  )
}

export default Specification