import React, { useState } from 'react'
import './Footer.css'
const Footer = () => {

    const date= useState(new Date().getFullYear())
  return (
    <div className='footer'>
      <p> &copy; {date} All rights resreved.</p>
      <ul>
        <li>Private Policy</li>
        <li>Terms of Services</li>
      </ul>
    </div>
  )
}

export default Footer
