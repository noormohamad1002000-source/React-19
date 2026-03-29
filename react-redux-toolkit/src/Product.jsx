
import {useDispatch, useSelector} from "react-redux"
import { addItem,removeItem,resetItem } from "./assets/redux/slice";
import { useEffect } from "react";
import {fetchProducts} from "./assets/redux/productSlice"

const Product = () => {
const dispatch = useDispatch();

useEffect(()=>{
dispatch(fetchProducts())
},[])

const selector =  useSelector((state)=>console.log(state))




return (
    <div>
      <main className="product-container">
        <div className="product-gallery">
          <div className="main-image">
            <img
              src="https://m.media-amazon.com/images/I/61HDCGJEBlL._AC_UF1000,1000_QL80_.jpg"
              alt="Premium Wireless Headphones"
            />
          </div>
          
        </div>

        <div className="product-details">
          <div className="breadcrumbs">
            <a href="#">Home</a> / <a href="#">Electronics</a> / Headphones
          </div>

          <h1 className="product-title">
            Premium Wireless Over-Ear Headphones
          </h1>

          <div className="product-rating">
            ⭐⭐⭐⭐⭐ <span>(128 Reviews)</span>
          </div>

          <div className="product-price">
            $249.99 <span className="original-price">$299.99</span>
          </div>

          <p className="product-description">
            Experience industry-leading noise cancellation and breathtaking
            sound quality. These headphones offer 30 hours of battery life,
            plush ear cushions for all-day comfort, and intuitive touch
            controls.
          </p>

          <div className="product-options">
            <label htmlFor="color-select">Color:</label>
            <select id="color-select" name="color">
              <option value="midnight-black">Midnight Black</option>
              <option value="silver-frost">Silver Frost</option>
              <option value="navy-blue">Navy Blue</option>
            </select>
          </div>

          <button onClick={ ()=>dispatch(addItem(1))}  className="add-to-cart-btn">Add to Cart</button>
          <button onClick={ ()=>dispatch(removeItem(1))}  className="Remove-from-cart-btn">Remove from Cart</button>
          <button onClick={ ()=>dispatch(resetItem(1))}  className="Remove-from-cart-btn">Reset Item Cart</button>

        
        </div>
      </main>
    </div>
  );
};

export default Product;
