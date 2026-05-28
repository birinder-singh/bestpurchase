import React, { useState } from 'react'
import './ProductDisplay.css'
import star_icon from "../Assets/star_icon.png";
import star_dull_icon from "../Assets/star_dull_icon.png";
import { useContext } from 'react';
import { ShopContext } from '../../Context/ShopContext';


const ProductDisplay = (props) => {
const {product} = props;
const {addToCart} = useContext (ShopContext);
const [selectedSize, setSelectedSize] = useState('');
const sizes = ['S', 'M', 'L', 'XL', 'XXL'];

  return (
    <div className='productdisplay'>
        <div className="productdisplay-left">
        <div className="productdisplay-img-list">
        <img src={product.image} alt="" />
        <img src={product.image} alt="" />
        <img src={product.image} alt="" />
        <img src={product.image} alt="" />

        </div>
        <div className="productdisplay-img">
        <img className='productdisplay-main-img' src={product.image} alt="" />

        </div>
        </div>

        
<div className="productdisplay-right">
<h1>{product.name}</h1>
<div className="productdisplay-right-star">
<img src={star_icon} alt="" />
<img src={star_icon} alt="" />
<img src={star_icon} alt="" />
<img src={star_icon} alt="" />
<img src={star_dull_icon} alt=""/>
<p>(122)</p>
</div>


<div className="productdisplay-right-prices">
<div className="productdisplay-right-price-old">${product.old_price}</div>
<div className="productdisplay-right-price-new">${product.new_price}</div>
</div>
 
 <div className="productdisplay-right-description">
 {product.description || 'No description available for this product.'}
 </div>
<div className="productdisplay-right-size">
    <h1>Select Size</h1>
    <div className="productdisplay-right-sizes">
      {sizes.map((size) => (
        <div
          key={size}
          className={selectedSize === size ? 'selected' : ''}
          onClick={() => setSelectedSize(size)}
        >
          {size}
        </div>
      ))}
    </div>
    {selectedSize && <p className="selected-size-note">Selected size: {selectedSize}</p>}
</div>

<button onClick={() => {addToCart(product.id, selectedSize)}}>ADD TO CART</button>
<p className='productdisplay-right-category'><span>Category : </span>{product?.category ? (product.category.charAt(0).toUpperCase() + product.category.slice(1)) : 'Uncategorized'} - {product?.name}</p>
<p className='productdisplay-right-category'><span>Specifications : </span>{product?.tags && product.tags.length>0 ? product.tags.join(', ') : 'Modern, Latest'}</p>
</div>

</div>
  )
}

export default ProductDisplay