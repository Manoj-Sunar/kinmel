import FeaturesComponent from "./FeaturesComponent"



const Features = () => {
    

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
    <div className='md:py-5 flex items-center gap-x-5  md:flex-row flex-col-reverse gap-y-4 w-full'>
        <div className='md:w-[50%] flex flex-col md:gap-y-3 gap-y-5 w-full'>
           {
            featuresDetails.map((item,index)=><FeaturesComponent key={index} data={item}/>)
           }
        </div>
        <div className='md:w-[50%]'>
                <img src="https://s3-alpha-sig.figma.com/img/b4f4/6f24/27bacd04493b14e101d11c09727edf26?Expires=1746403200&Key-Pair-Id=APKAQ4GOSFWCW27IBOMQ&Signature=E2hpa9ln1dSW~fHpahGvhYcodgshiwkAYAG5OFhRaK-NXSH8hQ6KAQLE15rVJCZKpE-YLi52EAQu8PnPCuyl2-SXVvhFwGt2OOH0OAk0q9YDH5w-UecDwUSsKBQca8je5x2wrQAgY-16gS4qxnNy80CwPfpxjw7kDselYlKYtQxTTNI7SYReMwdikXGpsrkbgEwlcfO6dr7B3LrRCgGp1WC~CQLTerpt3TtP2~SngssYMeiUyFhoUKY~dQssiQZlRgu~qHgU6UcVvbaN3M8YDZxV7RBaHYvy8OQLMGK60lafRVqqKp2-QLwhJhWA-~wL8GJ-4YuK~wMtELGcn0tCog__" alt="" className='w-full object-cover rounded-xs shadow-xs'/>
        </div>
    </div>
  )
}

export default Features