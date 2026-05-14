import { useState } from 'react'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'
import Program from './Components/Programs/Program'
import Title from './Components/Title/Title'
import About from './Components/About/About'
import Campus from './Components/Campus/Campus'
import Testimonial from './Components/Testimonials/Testimonial'
import Contact from './Components/Contact/Contact'
import Footer from './Components/Footer/Footer'

function App() {
  return(
    <>
    <div>
      <Navbar/>
      <Hero/>
      <div className="container">
        <Title subTitle="Our Programs" Title="What we offer"/>
        <Program/>
        <About/>
         <Title subTitle="Gallery" Title="Campus Photos"/>
         <Campus/>
             <Title subTitle="Tstimonial" Title="What Student Says"/>
             <Testimonial/>
              <Title subTitle="Contact Us" Title="Get in Touch"/>
              <Contact/>
              <Footer/>
      </div>
    </div>
    </>
  )
}
export default App
