import React from 'react'
import { Link } from 'react-router'

const Product = ({data}) => {

    console.log(data)
    
  return (
    <>
      {data?.map((product, i)=>(
        <div key={i}>
          <Link to={`/${i}`}>
          <img src={product?.image} alt="" />
          </Link>
          <h3>{product?.title}</h3>
          <p>{product?.description}</p>
          <p>{product?.category}</p>
          <p>${product?.price}</p>
        </div>
     ))}   
     
       
    </>
  )
}

export default Product
