import React from 'react'
import "./Footer.css"
import footer_logo from "../../assets/logo.png"
import instagram_icon from "../../assets/insta_logo.png"
import facebook_icon from "../../assets/facebook_icon.png"
import whatsapp_icon from "../../assets/whatsapp_icon.png"

const Footer = () => {
  return (
    <div className='footer'>
      <div className="footer-logo">
        <img src={footer_logo} alt="" height='50px' />
        <p>Shop Me</p>
      </div>
      <ul className='footer-links'>
        <li>About</li>
        <li>Product</li>
        <li>Offices</li>
        <li>Company</li>
        <li>Contact</li>
      </ul>
      <div className='footer-social-icon'>
        <div className="footer-icon-container">
          <img src={instagram_icon} alt="" height='40px' />
        </div>

        <div className="footer-icon-container">
          <img src={facebook_icon} alt="" height='40px' />
        </div>

        <div className="footer-icon-container">
          <img src={whatsapp_icon} alt="" height='40px' />
        </div>

      </div>
      <div className="footer-copyright">
        <hr />
        <p>Copyright @ 2026 - All Right Reserved</p>
      </div>

    </div>
  )
}

export default Footer
