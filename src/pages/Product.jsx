import React from 'react'
import { Link} from 'react-router-dom'

export default function Product() {
    const products= [
        {id:1, name: "Product 1"},
        {id:2, name: 'Product 2'},
        {id:3, name: "Product 3"}
    ];
  return (
    <div>
        <h1>Product List</h1>
        <ul>
            {products.map((p)=> (
                <li key={p.id}>
                    <Link to = {'/products/' + p.id} >{p.name}</Link>
                </li>
            ))}
        </ul>
    </div>
  )
}
