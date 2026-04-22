import React, { useEffect, useState } from 'react'

const Products = () => {
    const [allProduct,setAllProduct] = useState([])
   async function getProduct(){
    try {
         let url = "https://dummyjson.com/todos";
    let resp = await fetch(url);
    let data = resp.json()
    console.log(data);
    setAllProduct(data.products)
        
   
    } catch (error) {
        console.log(error.response);
        
    }

   }

    useEffect(()=>{
        getProduct()
    },[])
  return (
    <div>
        <h1>Products</h1>
        {}
        
    </div>
  )
}

export default Products