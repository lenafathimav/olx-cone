import React from 'react'
import './Footer.css'

const links = {
  'POPULAR LOCATIONS': ['Kolkata', 'Mumbai', 'Chennai', 'Pune', 'Delhi', 'Bangalore', 'Hyderabad', 'Ahmedabad'],
  'TRENDING LOCATIONS': ['Bhubaneshwar', 'Mysore', 'Indore', 'Jaipur', 'Surat', 'Nagpur', 'Lucknow', 'Patna'],
  'ABOUT US': ['About OLX Group', 'Careers', 'Contact Us', 'OLX for Business', 'Sitemap'],
  'OLX': ['Blog', 'Help', 'Sitemap', 'Legal & Privacy information', 'Vulnerability Disclosure Program'],
};

const categories = ['Cars', 'Motorcycles', 'Mobile Phones', 'For Sale: Houses & Apartments', 'Scooters', 'Commercial & Other Vehicles', 'For Rent: Houses & Apartments', 'Furniture', 'Fashion', 'Books, Sports & Hobbies'];


const Footer = () => {
  return (
    <footer className='footer'>

        <div className='footer-top'>
            {Object.entries(links).map(([title,items])=>(
                <div className="footer-col">

                <h4 className='footer-col-title'>{title}</h4>

                <ul>
                    {items.map(item=>(
                        <li key={item}><a href="/">{item}</a></li>
                    ))}
                </ul>

            </div>

            ))}
            
            

        </div>



  <div className="footer-cats">
        <h4 className="footer-col-title">POPULAR CATEGORIES</h4>
        <div className="footer-cats-list">
          {categories.map(cat => (
            <a key={cat} href="/">{cat}</a>
          ))}
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-left">
          <img src="/olx_logo_2025.svg" alt="OLX" height="32" />
          <span>© 2025 OLX</span>
        </div>
        <div className="footer-bottom-right">
          <a href="/">Help</a>
          <a href="/">Sitemap</a>
          <a href="/">Legal & Privacy</a>
        </div>
      </div>

    </footer>
  )
}

export default Footer
