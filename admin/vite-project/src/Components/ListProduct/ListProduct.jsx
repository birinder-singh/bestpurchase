import React,{useEffect,useState} from 'react'
import { useNavigate } from 'react-router-dom'
import './ListProduct.css'
import cross_icon from '../../assets/cross_icon.png'

const ListProduct = () => {

  const [allproducts,setAllProducts]=useState([]);
  const navigate = useNavigate();

  const fetchInfo = async ()=>{
    await  fetch('http://localhost:4000/allproducts')
    .then((res)=>res.json())
    .then((data)=>{setAllProducts(data)});
  }

  useEffect(()=>{
      fetchInfo();
  },[])

  const remove_product = async (id)=>{
    await fetch('http://localhost:4000/removeproduct',{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type':'application/json',
      },
      body:JSON.stringify({id:id})
    })
    await fetchInfo();
  }

  const edit_product = (product) => {
    navigate('/addproduct', { state: { product } });
  }

  return (
    <div className='list-product'>
      <h1>All Products</h1>
      <div className="listproduct-format-main listproduct-header">
        <p>Image</p>
        <p>Title</p>
        <p>Old Price</p>
        <p>New Price</p>
        <p>Category</p>
        <p>Remove</p>
        <p>Edit</p>
      </div>
      <div className="listproduct-allproducts">
        <hr/>
        {allproducts.map((product) => (
          <React.Fragment key={product.id || product._id}>
            <div className="listproduct-format-main listproduct-format">
              <img src={product.image} alt={product.name} className="listproduct-product-icon" />
              <p>{product.name}</p>
              <p>${product.old_price}</p>
              <p>${product.new_price}</p>
              <p>{product.category}</p>
              <img
                onClick={() => remove_product(product.id)}
                className='listproduct-remove-icon'
                src={cross_icon}
                alt="Remove"
              />
              <button className='listproduct-edit-btn' onClick={() => edit_product(product)}>Edit</button>
            </div>
            <hr/>
          </React.Fragment>
        ))}
      </div>
    </div>
  )
}

export default ListProduct
