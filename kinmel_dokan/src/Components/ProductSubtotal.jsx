

const ProductSubtotal = () => {
  return (
    <div className='w-full flex flex-col  py-5 gap-3'>
    <div className='w-full flex flex-col gap-3 py-2 border-b border-gray-300 px-5'>
        <div className='flex w-full justify-between items-center'>
            <h1 className=''>Item Subtotal</h1>
            <span className='font-semibold text-[18px]'>Rs 15,000</span>
        </div>
        <div className='flex w-full justify-between items-center'>
            <h1 className=''>Shipping Fee</h1>
            <span className='font-semibold text-[18px]'>Rs 50</span>
        </div>
    </div>
    <div className='flex w-full justify-between items-center px-5'>
        <h1 className='font-medium'>Total</h1>
        <span className='font-medium text-[18px]'>Rs 1500</span>
    </div>
 </div>
  )
}

export default ProductSubtotal