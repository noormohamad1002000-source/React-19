import React from 'react'
import { useSelector } from 'react-redux';

const AddToCart = () => {
  const count = useSelector((state) => state.cart.value);

  
  return (
    <div>
       <div className="cart-container">
            <svg className="cart-icon" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="9" cy="21" r="1"></circle>
                <circle cx="20" cy="21" r="1"></circle>
                <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path>
            </svg>
            <span className="cart-badge"> {count} </span>
        </div>
    </div>
  )
}

export default AddToCart
