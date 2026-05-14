import React from 'react'
import './Hero.css'
import dark_arrow from '../../assets/dark-arrow.png'

const Hero = () => {
  return (
    <div className='hero container'>
      <div className='hero-text'>
        <h1>We Ensure better education for a better world</h1>
        <p>Education is the key to a better future. We are committed 
            to providing quality education to all.</p>
            <button className='btn'>Explore more <img src={dark_arrow} alt="Explore" /></button>
      </div>
    </div>
  )
}

export default Hero
