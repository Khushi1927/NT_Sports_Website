import React from 'react'
import Navbar from '../components/layout/Navbar'
import Banner from '../components/features/Herobanner'
import FeaturesSection from '../components/features/FeaturesSection'
import About from '../components/features/About'
import Footer from '../components/layout/Footer'
import Gallery from '../components/layout/Gallery'

const Homepage = () => {
  return (
    <div>
      <Navbar/>
      <Banner/>
      <FeaturesSection/>
      <About/>
      <Gallery/>
      <Footer/>
    </div>
  )
}

export default Homepage
