import React from 'react'
import "./Iteam.css"
import { Link } from 'react-router-dom'

const Iteam = (props) => {

  const abc = ()=>{
    window.scrollTo(0,0)
  }
 

  return (
    <div className='item'>
      <div className='item-img-div'>
      <Link to={`/product/${props.id}`}>
      <img onClick={abc}
      src={props.image} alt="" /></Link>  
      </div>
      <p>{props.name}</p>
      <div className='item-prices'>
        <div className="item-price-new">
          ${props.new_price}
        </div>
        <div className="item-price-old">
          ${props.old_price}
        </div>
      </div>
    </div>
  )
}

export default Iteam
