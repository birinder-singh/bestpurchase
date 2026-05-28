import React, { useState } from 'react'
import './Footer.css'
import footer_logo from '../Assets/logo_big.png'
import instagram_icon from '../Assets/instagram_icon.png'
import pinterest_icon from '../Assets/pinterest_icon.png'
import whatsapp_icon from '../Assets/whatsapp_icon.png'
import { useNavigate } from 'react-router-dom'

const Footer = () => {
  const [selectedSection, setSelectedSection] = useState('')
  const navigate = useNavigate()

  const handleFooterClick = (section) => {
    if (section === 'products') {
      navigate('/gents')
      return
    }
    setSelectedSection(section)
  }

  return (
    <div className='footer'>
      <div className='footer-logo'>
        <img src={footer_logo} alt="" height='30px' width='50px'/>
        <p>SMART SHOP</p>
      </div>
      <ul className="footer-links">
        <li>
          <button type="button" onClick={() => handleFooterClick('company')}>
            Company
          </button>
        </li>
        <li>
          <button type="button" onClick={() => handleFooterClick('products')}>
            Products
          </button>
        </li>
        <li>
          <button type="button" onClick={() => handleFooterClick('offices')}>
            Offices
          </button>
        </li>
        <li>
          <button type="button" onClick={() => handleFooterClick('contact')}>
            Contact
          </button>
        </li>
      </ul>
      {selectedSection === 'company' && (
        <div className="footer-detail">
          <h3>Company</h3>
          <p>Smart Shop is a modern e-commerce destination offering stylish apparel, accessories, and lifestyle products with fast delivery and a great shopping experience.</p>
        </div>
      )}
      {selectedSection === 'offices' && (
        <div className="footer-detail">
          <h3>Offices</h3>
          <p>Headquarters: 123 Smart Street, New York, NY</p>
          <p>Europe Office: 45 Fashion Avenue, London, UK</p>
          <p>Asia Pacific: 77 Trendy Road, Mumbai, India</p>
        </div>
      )}
      {selectedSection === 'contact' && (
        <div className="footer-detail">
          <h3>Contact</h3>
          <p>Phone: 9056080971</p>
          <p>Email: birinderbhinder17@gmail.com</p>
        </div>
      )}

      <div className="footer-social-icons">
      <div className="footer-icons-container">
      <img src={instagram_icon} alt="" />
      </div>

      <div className="footer-icons-container">
      <img src={pinterest_icon} alt="" />
      </div>

      <div className="footer-icons-container">
      <img src={whatsapp_icon} alt="" />
      </div>

      </div>

     <div className="footer-copyright">
     <hr/>
     <p>Copyright @ 2026 - All Rights Reserved.</p>
     </div>


    </div>
  )
}

export default Footer
