import React from 'react'
import HeroSection from '../../Components/HeroSection'
import BrowseByCategory from './HomePageComponent/BrowseByCategory'
import BestSellingProducts from './HomePageComponent/BestSellingProducts'
import NewArrival from './HomePageComponent/NewArrival'
import AllProducts from './HomePageComponent/AllProducts'
import SubFooter from '../../Components/CommonComponents/SubFooter'

const Home = () => {
  return (
    <div>
        <HeroSection/>
        <BrowseByCategory/>
        <BestSellingProducts/>
        <NewArrival/>
        <AllProducts/>
        <SubFooter/>
    </div>
  )
}

export default Home