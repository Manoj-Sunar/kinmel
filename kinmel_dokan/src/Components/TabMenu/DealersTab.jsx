import DealersCard from "../CommonComponents/DealersCard"





const DealersTab = () => {
  return (
    <div className='md:py-8 grid md:grid-cols-3 md:gap-10 gap-3'>
           {
             [1,2,3].map((item,index)=><DealersCard key={index}/>)
           }
    </div>
  )
}

export default DealersTab