import React from 'react'
import "./Popular.css"
import Iteam from '../Iteam/Iteam'
import data_product from '../../assets/data'

const Popular = () => {
  return (
    <div className='popular'>
      <h1>POPULAR IN MEN</h1>
      <hr />
      <div className='popular-item'>
        {data_product.map((item,i)=>{
          return <Iteam key = {i} id = {item.Id} name= {item.name} image ={item.image} new_price={item.new_price} old_price= {item.old_price} category= {item.category}/>
        })}
      </div>
    </div>
  )
}

export default Popular
