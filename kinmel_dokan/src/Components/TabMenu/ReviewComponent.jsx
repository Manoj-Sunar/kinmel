
import LinearProgress, { linearProgressClasses } from '@mui/material/LinearProgress';
import { Rating, Stack, styled } from '@mui/material';
import StarBorderPurple500OutlinedIcon from '@mui/icons-material/StarBorderPurple500Outlined';


const BorderLinearProgress = styled(LinearProgress)(({ theme }) => ({
    height: 5,
    borderRadius: 3,
    [`&.${linearProgressClasses.colorPrimary}`]: {
        backgroundColor: '#78788029', // Remaining progress (track) color
    },
    [`& .${linearProgressClasses.bar}`]: {
        borderRadius: 5,
        backgroundColor: '#E5A000', // Filled progress color
    },
}));


const ReviewsComponents = () => {
    return (
        <div className='grid md:grid-cols-2 gap-8'>
            <ReviewsCard />
            <div className='grid grid-cols-1 gap-8'>
               {
                [1,2,3,4].map((item,index)=> <UserReview  key={index}/>)
               }
            </div>
        </div>
    )
}

export default ReviewsComponents






//reviews card

export const ReviewsCard = () => {

    return (
        <>
            <div className=' bg-[#E9E9EA] flex flex-col gap-y-10 items-center md:py-30 px-5 rounded-xs '>
                <div className='w-full flex flex-col gap-y-4 items-center'>
                    <h1 className='text-[#1E1E1E] text-[35px] font-bold'>4.9</h1>
                    <Rating name="full-rating" defaultValue={1} precision={5} />
                    <p className='text-[#1E1E1E] text-[14px]'>Based on 156 reviews</p>
                </div>

                <div className='w-full'>
                    {
                        [25, 50, 80, 40].map((item, index) => <ReviewsProgressBar value={item} key={index} />)
                    }
                </div>

            </div>
        </>
    )
}




// Reviews progress bar

export const ReviewsProgressBar = ({ value }) => {



    return (
        <>

            <div className='flex items-center gap-x-2 p-2'>
                <div className='flex items-center gap-x-1'>
                    <span className='text-[14px]'>5</span>
                    <StarBorderPurple500OutlinedIcon sx={{ fontSize: '14px' }} />
                </div>
                <Stack spacing={2} sx={{ flexGrow: 1 }}>

                    <BorderLinearProgress
                        variant="determinate"
                        value={value}
                        color="primary"
                        trackcolor="#78788029"
                        barcolor="#E5A000"
                    />
                </Stack>
                <span className='text-[14px]'>{value}%</span>
            </div>
        </>
    )

}





// user Reviews
export const UserReview = () => {

    return (
        <>

            <div className='flex  items-start border-b  p-1 border-gray-400 text-[15px]'>
            <div className='flex flex-col gap-y-2 md:w-[80%]'>
                <h1 className='text-[14px] font-medium '>Kritima Khanal</h1>
                <Rating name="full-rating" defaultValue={1} precision={5} />
                <div className='flex flex-col gap-y-1'>
                    <h2 className=' font-medium text-[15px]'>Excellent Product Highly Recommended</h2>
                    <span className=' text-[15px]'>Supporting line text lorem ipsum dolor sit amet, consectetur.</span>
                </div>
            </div>
            <div className=' md:w-[50%] flex justify-end'>
                <span className='text-[15px] '>March 12,2025</span>
            </div>
            </div>


        </>
    )
}