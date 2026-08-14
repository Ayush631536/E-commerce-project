import React, { useContext } from 'react'
import './ProductDisplay.css'
import star_icon from '../../assets/star_icon.png'
import halfstar_icon2 from '../../assets/halfstar_icon2.png'
import { ShopContext } from '../../context/ShopContext'

const ProductDisplay = (props) => {
  const { product } = props;
  const {addTocart} = useContext(ShopContext);
  return (
    <div className='productdisplay'>
      <div className="productdisplay-left">
        <div className="productdisplay-img-list">
          <img src={product.image} alt="" height='200px' />
          <img src={product.image} alt="" height='2000px' />
          <img src={product.image} alt="" height='200px' />
         
        </div>
        <div className='productdisplay-img'>
          <img className='productdisplay-main-img' src={product.image} alt="" height='300px' />
        </div>
      </div>
      <div className="productdisplay-right">
        <h1>{product.name}</h1>
        <div className="productdisplay-right-star">
          <img src={star_icon} alt="" height='20px' />
          <img src={star_icon} alt="" height='20px' />
          <img src={star_icon} alt="" height='20px' />
          <img src={star_icon} alt="" height='20px' />
          <img src={halfstar_icon2} alt="" height='16px' />
          <p>(130)</p>
        </div>
        <div className="productdisplay-right-prices">
          <div className="productdisplay-right-old">
            ${product.old_price}
          </div>
          <div className="productdisplay-right-new">
            ${product.new_price}
          </div>
        </div>
        <div className="productdisplay-right-description">
          Lorem ipsum dolor sit amet consectetur adipisicing elit. Eos voluptates rem voluptatum commodi corporis perspiciatis? Facilis sunt voluptate esse ipsa, voluptatum recusandae quasi ad a facere quis nihil vitae mollitia?
        </div>
        <div className="productdisplay-right-size">
          <h1>Select Size</h1>
          <div className="productdisplay-right-sizes">
            <div>S</div>
            <div>M</div>
            <div>L</div>
            <div>XL</div>
            <div>XXL</div>
          </div>
        </div>
        <button onClick={()=>{addTocart(product.Id)}}>ADD TO CART</button>
        <div className="productdisplay-right-category">
          <span>Category: <span>Women , T-Shirt, Crop Top</span></span>
        </div>
        <div className="productdisplay-right-category">
          <span>Tags: <span>Modern , Latest, Trends Shorts</span></span>
        </div>
      </div>
    </div>
  )
}

export default ProductDisplay
