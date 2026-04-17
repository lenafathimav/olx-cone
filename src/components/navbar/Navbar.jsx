import React, { useState } from 'react'
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import './Navbar.css'

const Navbar = () => {


   const [menuOpen,setMenuOpen]=useState(false)
   const [dropdownOpen,setDropdownOpen]=useState(false)
   const {user,logout}=useAuth()
   const navigate=useNavigate()

  return (
    
    <header className='navbar'>
        <div className='navbar-inner'>

         
         <div className="navbar-logo-wrap">
            <a href="/">

            <img src="/olx_logo_2025.svg" alt="" width="104" height="45"  />
            
            </a>
         </div>


         <div className="navbar-location">
            <img src="/icon-location.svg" alt="" width="24" height="24" />
             <input className="location-input" placeholder="Search city, area or locality" defaultValue="Kerala" />

             <button>
                <img src="/icon-arrow.svg" alt="" width="14" height="14"/>
             </button>
         </div>

         <div className="navbar-search">
 <input type="text" placeholder="Find Cars, Mobile Phones and more..." />
    <div className="search-btn">

        <img src="/icon-search.svg" alt=""  width="24" height="24" />
    </div>
 </div>

 <div className="navbar-right">

   <div className="navbar-wishlist" onClick={() => navigate('/wishlist')}>
  <img src="/icon-wishlist.svg" alt="wishlist" width="24" height="24" />
  <span>Wishlist</span>
</div>

   
   {user ? (

 
    <div className="navbar-profile">

         <button className="navbar-profile-btn" onClick={()=>setDropdownOpen(prev=>!prev)}>

            <img src="/icon-login.svg" alt=""  width="28" height="28" />
            <span>Account</span>
         </button>

         {dropdownOpen && (


         <div className="navbar-dropdown">
            <div className="navbar-dropdown-email">{user.email}</div>
 <button className="navbar-dropdown-item" onClick={() => { navigate('/my-ads'); setDropdownOpen(false); }}>📋 My Ads</button>
            <button className="navbar-dropdown-item logout" onClick={() => { logout(); setDropdownOpen(false); }}>🚪 Logout</button>
         </div>
          )}

    </div>
   ):(
    <button className='navbar-login' onClick={()=>navigate('/login')}>
      <img src="/icon-login.svg" alt="" width="28" height="28" />
      <span>Login</span>
    </button>
    )}


<button className='navbar-cell' onClick={()=>user ? navigate('/sell'):navigate('/login')}>
   <img src="/addButton-removebg-preview.png" alt="" width="90" height="45" />
</button>
     
 </div>





</div>

 {menuOpen && (
        <div className="navbar-mobile-menu">
          <div className="mobile-search">
            <input type="text" placeholder="Find Cars, Mobile Phones and more..." />
            <div className="search-btn">
              <img src="/icon-search.svg" alt="search" width="20" height="20" />
            </div>
          </div>
          <div className="mobile-location">
            <img src="/icon-location.svg" alt="location" width="20" height="20" />
            <input className="location-input" placeholder="Search city, area or locality" defaultValue="India" />
          </div>
          <a href="/wishlist" className="mobile-link">Wishlist</a>
          {user ? (
            <>
              <button className="mobile-link" onClick={() => { navigate('/my-ads'); setMenuOpen(false); }}>My Ads</button>
              <button className="mobile-link" onClick={logout}>Logout</button>
            </>
          ) : (
            <button className="mobile-link" onClick={() => { navigate('/login'); setMenuOpen(false); }}>Login</button>
          )}
          <button className="mobile-sell" onClick={() => { user ? navigate('/sell') : navigate('/login'); setMenuOpen(false); }}>
            <img src="/addButton-removebg-preview.png" alt="sell" width="90" height="45" />
          </button>
        </div>
      )}

    </header>
  )
}

export default Navbar
