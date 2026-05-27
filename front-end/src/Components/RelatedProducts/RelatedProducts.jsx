import React, {useContext} from 'react'
import './RelatedProducts.css'
import Item from '../Item/Item'
import { ShopContext } from '../../Context/ShopContext'

const RelatedProducts = ({currentId}) => {
  const { all_product } = useContext(ShopContext);
  const related = all_product ? all_product.filter(p => p.id !== Number(currentId)) : [];

  return (
    <div className='relatedproducts'>
      <h1>Related Products</h1>
      <hr/>
      <div className="relatedproducts-item">
        {related && related.length>0 ? (
          related.map((item,i)=>{
            return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price}/>
          })
        ) : (
          <p>No other products available.</p>
        )}
      </div>
    </div>  
  )
}

export default RelatedProducts
