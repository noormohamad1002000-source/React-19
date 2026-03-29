import React from 'react'
import AddToCart from './AddToCart'

const Header = () => {
  return (
    <div>
       <header className="site-header">
        <div className="logo">
            <a href="#">BrandName</a>
        </div>

        <nav className="main-nav">
            <ul>
                <li><a href="#">Home</a></li>
                <li><a href="#">Shop</a></li>
                <li><a href="#">About</a></li>
            </ul>
        </nav>

       <AddToCart/>
    </header>
    </div>
  )
}

export default Header
