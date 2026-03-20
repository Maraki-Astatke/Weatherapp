import React from 'react'
import { useGetProductsQuery, useDeleteProductMutation } from './features/api/productApi';

function Product() {
    const { data, isLoading, error } = useGetProductsQuery(); 
    const [deleteProduct] = useDeleteProductMutation();
    
    if (isLoading) return <p className='text-amber-200'>loading ..</p>
    if (error) return <p>Error</p>


  return (
    <div className='text-amber-500'>
      <h1 className='text-yellow'>list of products</h1>

      {
        data.slice(0,60).map(product =>(
            <div key={product.id}>
                <p>{product.title}</p>
                <button onClick={() => deleteProduct(product.id) }>delete</button>
            </div>
        ))
    }
    </div>
  )
}

export default Product;
