import React from 'react'
import './Hero.css'
import hand_2_icon from '../../assets/hand-2-icon.png'
import arrow_icon from '../../assets/arrow-icon.webp'
import mens3 from '../../assets/men3-removebg-preview.png'

const Hero = () => {
  return (
    <div className='hero'>
      <div className="hero-left">
        <h2>Best  Deals!   Best  Prices!</h2>

        <div className="hero-hand-icon">
          <p>New</p>
          <img src={hand_2_icon} alt="" height='60px' />
        </div>
        <p>collections</p>
        <p>for everyones</p>
        <div className="hero-latest-btn">
          <div>Latest Collection</div>
          <img src={arrow_icon} alt="" height='30px' />
        </div>

      </div>

      <div className="hero-right">
        <img src={mens3} alt="" height='500px' />
      </div>
    </div>
  )
}

export default Hero
