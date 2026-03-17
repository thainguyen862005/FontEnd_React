import React from 'react'
import { Link} from 'react-router-dom'


export default function Homepage() {
  return (
    <div className='App'>
      <nav>
        <ul>
          <li><Link to="/">Homepage</Link></li>
          <li><Link to="/contact">Contact</Link></li>
          <li><Link to="/news">News</Link></li>
          <li><Link to = "/products">Products</Link></li>
          <li><Link to="/products/:id">Product Detail</Link></li>
        </ul>
      </nav>
    
    

    </div>

  )
}
