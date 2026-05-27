import React, { useContext, useState } from 'react'
import './CartItems.css'
import { ShopContext } from '../../Context/ShopContext'
import remove_icon from '../Assets/cart_cross_icon.png'
import { useNavigate } from 'react-router-dom'


const CartItems = () => {
const {getTotalCartAmount,all_product,cartItems,removeFromCart} = useContext(ShopContext);
const [promoCode, setPromoCode] = useState('');
const [promoMessage, setPromoMessage] = useState('');
const [discount, setDiscount] = useState(0);
const navigate = useNavigate();

const handleCheckout = () => {
  const total = getTotalCartAmount();
  if (total <= 0) {
    alert('Your cart is empty. Add items before proceeding to checkout.');
    return;
  }
  if (!localStorage.getItem('auth-token')) {
    alert('Please login before proceeding to checkout.');
    navigate('/login');
    return;
  }
  alert('Checkout flow is not implemented in this demo. Redirecting to the home page.');
  navigate('/');
}

const handleApplyPromo = () => {
  const code = promoCode.trim().toUpperCase();
  if (!code) {
    setPromoMessage('Enter a promo code to apply.');
    setDiscount(0);
    return;
  }
  if (code === 'SAVE10') {
    setDiscount(0.10);
    setPromoMessage('Promo applied: 10% discount');
  } else if (code === 'SAVE20') {
    setDiscount(0.20);
    setPromoMessage('Promo applied: 20% discount');
  } else {
    setDiscount(0);
    setPromoMessage('Invalid promo code.');
  }
}

  return (
    <div className='cartitems'>
      <div className="cartitems-format-main">
      <p>Products</p>
      <p>Title</p>
      <p>Size</p>
      <p>Price</p>
      <p>Quantity</p>
      <p>Total</p>
      <p>Remove</p>
      </div>
      <hr/>
      {Object.keys(cartItems).map((cartKey)=>{
        if (cartItems[cartKey]>0)
        {
          const [productIdStr, size] = cartKey.split('_');
          const productId = Number(productIdStr);
          const product = all_product.find((e)=> e.id === productId);
          if(!product) return null;
          return <div key={cartKey}>
          <div className="cartitems-format cartitems-format-main">
          <img src={product.image} alt="" className='carticon-product-icon'/>
          <p>{product.name}</p>
          <p>Size: {size}</p>
          <p>${product.new_price}</p>
          <button className='cartitems-quantity'>{cartItems[cartKey]}</button>
          <p>${product.new_price*cartItems[cartKey]}</p>
          <img className='cartitems-remove-icon' src={remove_icon} onClick={()=>{removeFromCart(productId, size)}} alt="" />
              </div>
              <hr/>
              </div>
        }
        return null;
      })}
<div className="cartitems-down">
<div className="cartitems-total">
<h1>cart Totals</h1>
<div>
<div className="cartitems-total-item">
<p>SubTotal</p>
<p>${getTotalCartAmount()}</p>
  </div>  
  <hr />  
<div className="cartitems-total-item">
<p>Shipping Charges</p>
<p>Free</p>
</div>
<hr />
<div className="cartitems-total-item">
<h3>Total</h3>
<h3>${(getTotalCartAmount() * (1 - discount)).toFixed(2)}</h3>
</div>
</div>
<button onClick={handleCheckout}>PROCEED FOR CHECKOUT</button>
</div>
<div className="cartitems-promocode">
<p>If you have a promo code, Enter it here.</p>
<div className="cartitems-promobox">
<input
  type="text"
  placeholder='promo code'
  value={promoCode}
  onChange={(e) => setPromoCode(e.target.value)}
/>
<button onClick={handleApplyPromo}>Submit</button>
</div>
{promoMessage && <p className='cartitems-promo-message'>{promoMessage}</p>}
</div>
</div>
</div>
          
  )}
export default CartItems


