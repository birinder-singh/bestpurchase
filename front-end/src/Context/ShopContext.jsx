import React, { createContext, useEffect, useState } from "react";




export const ShopContext = createContext(null);

const getDefaultCart = ()=>{
    let cart = {};
    for (let index = 0; index < 300+1; index++) {
       cart[index]=0;
    }
     return cart;
   }
const ShopContextProvider = (props) => {


   const [all_product,setAll_Product] = useState([]);
    const [cartItems,setCartItems] = useState(getDefaultCart());
    const [cartSizes,setCartSizes] = useState({});

useEffect(()=>{
fetch('http://localhost:4000/allproducts')
.then((response)=>response.json())
.then((data)=>setAll_Product(data))

if(localStorage.getItem('auth-token')){
   fetch('http://localhost:4000/getcart',{
      method:'POST',
      headers:{
         Accept:'application/form-data',
         'auth-token':`${localStorage.getItem('auth-token')}`,
         'Content-Type':'application/json',
      },
      body:""
   }).then((response)=>response.json())
   .then((data)=>setCartItems(data));
}
},[])


    const addToCart = (itemId, size)=>{
        if (!size) {
          alert('Please select a size before adding to cart.');
          return;
        }
        const cartKey = `${itemId}_${size}`;
        setCartItems((prev)=>({...prev,[cartKey]:(prev[cartKey] || 0)+1}));
       if (localStorage.getItem('auth-token')){
         fetch('http://localhost:4000/addtocart',{
            method:'POST',
            headers:{
               Accept:'application/form-data',
               'auth-token':`${localStorage.getItem('auth-token')}`,
               'Content-Type':'application/json',
            },
            body:JSON.stringify({"itemId":itemId, "size": size}),
         })
         .then((response)=>response.json())
         .then((data)=>console.log(data));
       }
       }

     const removeFromCart = (itemId, size)=>{
      const cartKey = `${itemId}_${size}`;
      setCartItems((prev)=>{
         const current = prev[cartKey] || 0;
         if (current <= 1) {
           const nextCart = {...prev};
           delete nextCart[cartKey];
           return nextCart;
         }
         return {...prev,[cartKey]: current - 1};
      });
      if(localStorage.getItem('auth-token')){
         fetch('http://localhost:4000/removefromcart',{
            method:'POST',
            headers:{
               Accept:'application/form-data',
               'auth-token':`${localStorage.getItem('auth-token')}`,
               'Content-Type':'application/json',
            },
            body:JSON.stringify({"itemId":itemId, "size": size}),
         })
         .then((response)=>response.json())
         .then((data)=>console.log(data));
      }
     }
   

     
const getTotalCartAmount = () => {
let totalAmount = 0;
for (const cartKey in cartItems)
{
if (cartItems[cartKey]>0)
{
   const itemId = Number(cartKey.split('_')[0]);
   let itemInfo = all_product.find((product)=>product.id===itemId);
   if(itemInfo){
     totalAmount +=  cartItems[cartKey]* itemInfo.new_price ;
   }
}
}
return totalAmount;
}
     
const getTotalCartItems = () =>{
let totalItem = 0;
for(const cartKey in cartItems)
{
if (cartItems[cartKey]>0)
{
   totalItem += cartItems[cartKey];
}
}
return totalItem;
}


     const contextValue = {getTotalCartItems,getTotalCartAmount,all_product,cartItems,addToCart,removeFromCart};

    return(
       <ShopContext.Provider value={contextValue}>
        {props.children}
       </ShopContext.Provider>

    );
};

export default ShopContextProvider;