import React from 'react'
import './RelatedProduct.css'
import Iteam from '../Iteam/Iteam'
import data_product from '../../assets/data'

const RelatedProduct = () => {
  return (
    <div className='relatedproduct'>
      <h1>Related Products</h1>
      <hr />
      <div className="relatedproduct-item">
        {data_product.map((item,i)=> {
          return <Iteam key = {i} id = {item.Id} name= {item.name} image ={item.image} new_price={item.new_price} old_price= {item.old_price} category= {item.category}/>
        })}
      </div>
    </div>
  )
}

export default RelatedProduct
