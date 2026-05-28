import React, {useEffect, useState} from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import './AddProduct.css'
import upload_area from '../../assets/upload_area.svg'

const AddProduct = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [image,setImage] = useState(null);
  const [previewSrc,setPreviewSrc] = useState(upload_area);
  const [editMode,setEditMode] = useState(false);
  const [productDetails,setProductDetails] = useState({
    id:null,
    name:"",
    image:"",
    category:"women",
    new_price:"",
    old_price:"",
    description:"",
    tags:""
  })

  useEffect(()=>{
    if (location.state?.product) {
      const product = location.state.product;
      setEditMode(true);
      setProductDetails({
        id:product.id,
        name:product.name || "",
        image:product.image || "",
        category:product.category || "women",
        new_price:product.new_price || "",
        old_price:product.old_price || "",
        description:product.description || "",
        tags:product.tags ? product.tags.join(', ') : ""
      });
      setImage(product.image || null);
    }
  },[location.state]);

  useEffect(() => {
    if (!image) {
      setPreviewSrc(upload_area);
    } else if (typeof image === 'string') {
      setPreviewSrc(image);
    } else {
      setPreviewSrc(URL.createObjectURL(image));
    }
  }, [image]);

  const imageHandler = (e) =>{
    setImage(e.target.files[0]);
  }
  const changeHandler =(e)=>{
    setProductDetails({...productDetails,[e.target.name]:e.target.value})
  }

  const handleSubmit = async ()=> {
    let responseData;
    let product = {...productDetails};

    if (product.tags && typeof product.tags === 'string') {
      product.tags = product.tags.split(',').map(t=>t.trim()).filter(Boolean);
    }

    if (image && image instanceof File) {
      let formData = new FormData();
      formData.append('product',image);

      await fetch('http://localhost:4000/upload',{
        method:'POST',
        headers: {
          Accept:'application/json',
        },
        body:formData,
      }).then((resp)=> resp.json()).then((data)=>{responseData=data})

      if (!responseData?.success) {
        alert('Image upload failed.');
        return;
      }

      product.image = responseData.image_url;
    }

    if (!product.image) {
      alert('Please provide a product image.');
      return;
    }

    const endpoint = editMode ? 'http://localhost:4000/updateproduct' : 'http://localhost:4000/addproduct';

    await fetch(endpoint,{
      method:'POST',
      headers:{
        Accept:'application/json',
        'Content-Type':'application/json',
      },
      body:JSON.stringify(product),
    }).then((resp)=>resp.json()).then((data)=>{
      if (data.success) {
        alert(editMode ? 'Product Updated' : 'Product Added');
        navigate('/listproduct');
      } else {
        alert(editMode ? 'Update Failed' : 'Failed to add product');
      }
    })
  }

  return (
    <div className='add-product'>
      <h1>{editMode ? 'Edit Product' : 'Add Product'}</h1>
      <div className="addproduct-itemfield">
        <p>Product title</p>
        <input value={productDetails.name} onChange={changeHandler} type="text" name='name' placeholder='Type here'/>
      </div>

      <div className="addproduct-price">
        <div className="addproduct-itemfield">
          <p>Price</p>
          <input value={productDetails.old_price} onChange={changeHandler} type="text" name="old_price" placeholder='Type here' />
        </div>

        <div className="addproduct-itemfield">
          <p>Offer Price</p>
          <input value={productDetails.new_price} onChange={changeHandler} type="text" name="new_price" placeholder='Type here' />
        </div>
      </div>
      
      <div className="addproduct-itemfield">
        <p>Product Category</p>
        <select value={productDetails.category} onChange={changeHandler} name="category" className='add-product-selector'>
          <option value="women">Women</option>
          <option value="men">Men</option>
          <option value="kid">Kid</option>
        </select>
      </div>

      <div className="addproduct-itemfield">
        <label htmlFor="file-input">
          <img src={previewSrc} className='addproduct-thumnail-img' alt="" />
        </label> 
        <input onChange={imageHandler} type="file" name='image' id='file-input' hidden/>
      </div>

      <div className="addproduct-itemfield">
        <p>Product Description</p>
        <textarea value={productDetails.description} onChange={changeHandler} name='description' placeholder='Write product description here' rows={5}></textarea>
      </div>

      <div className="addproduct-itemfield">
        <p>Specifications (comma separated)</p>
        <input value={productDetails.tags || ''} onChange={changeHandler} type="text" name='tags' placeholder='e.g. Modern, Latest, Summer' />
      </div>
      <button onClick={handleSubmit}  className='addproduct-btn'>{editMode ? 'UPDATE' : 'ADD'}</button>
    </div>
  )
}

export default AddProduct
