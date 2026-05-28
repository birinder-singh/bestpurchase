import React, { useContext, useState, useMemo } from 'react'
import { useSearchParams, useNavigate } from 'react-router-dom'
import './CSS/ShopCategory.css'
import { ShopContext } from '../Context/ShopContext'
import dropdown_icon from '../Components/Assets/dropdown_icon.png'
import Item from '../Components/Item/Item'


const ShopCategory = (props) => {
  const {all_product}=useContext(ShopContext);
  const [searchParams, setSearchParams] = useSearchParams();
  const initialSort = searchParams.get('sort') || 'default';
  const [sortMode, setSortMode] = useState(initialSort);

  const filteredAndSorted = useMemo(() => {
    if (!all_product) return [];
    // filter by category prop
    const filtered = all_product.filter(item => props.category ? item.category === props.category : true);
    // sort based on sortMode using new_price (fallback to old_price)
    if (sortMode === 'low-high') {
      return filtered.slice().sort((a,b)=> (Number(a.new_price||a.old_price) - Number(b.new_price||b.old_price)));
    }
    if (sortMode === 'high-low') {
      return filtered.slice().sort((a,b)=> (Number(b.new_price||b.old_price) - Number(a.new_price||a.old_price)));
    }
    return filtered;
  }, [all_product, props.category, sortMode]);
  const navigate = useNavigate();
  const nextCategoryRoute = props.category === 'men'
    ? '/ladies'
    : props.category === 'women'
      ? '/kids'
      : props.category === 'kid'
        ? '/gents'
        : '/gents';

  return (
    <div className='shop-category'>
    <img className='shopcategory-banner' src={props.banner} alt="" height="100%" width="100%"/>
    <div className="shopcategory-indexSort">
     <p>
    <span>Showing 1-{filteredAndSorted.length} </span>out of {filteredAndSorted.length} products
     </p>
      <div className="shopcategory-sort">
     <label style={{display:'flex',alignItems:'center',gap:8}}>
       Sort by
       <select value={sortMode} onChange={(e)=>{
         const v = e.target.value;
         setSortMode(v);
         if (v === 'default') {
           // remove sort param
           const next = Object.fromEntries([...searchParams.entries()].filter(([k])=>k!=='sort'))
           setSearchParams(next);
         } else {
           setSearchParams({ ...Object.fromEntries(searchParams.entries()), sort: v });
         }
       }} style={{marginLeft:8}}>
         <option value="default">Default</option>
         <option value="low-high">Price: Low to High</option>
         <option value="high-low">Price: High to Low</option>
       </select>
       <img src={dropdown_icon} alt="" />
     </label>
     </div>
    </div>

  
<div className="shopcategory-products">
{filteredAndSorted.map((item,i)=>{
  return <Item key={i} id={item.id} name={item.name} image={item.image} new_price={item.new_price} old_price={item.old_price} />
})}
</div>

<div className="shopcategory-loadmore" onClick={() => navigate(nextCategoryRoute)} style={{cursor:'pointer'}}>
Explore More
</div>
    </div>
  )
}

export default ShopCategory
 