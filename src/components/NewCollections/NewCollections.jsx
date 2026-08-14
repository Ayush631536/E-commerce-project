import React from 'react'
import "./NewCollections.css"
import new_collection from '../../assets/newcollections'
import Iteam from '../../components/Iteam/Iteam'

const NewCollections = () => {
  return (
    <div className='newcollections'>
      <h1>NEW COLLECTIONS</h1>
      <hr />
      <div className="collections">
        {new_collection.map((item,i)=>{
          return <Iteam key = {i} id = {item.Id} name= {item.name} image ={item.image} new_price={item.new_price} old_price= {item.old_price} category= {item.category}/>
        })}
      </div>
    </div>
  )
}

export default NewCollections
