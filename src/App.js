import logo from './logo.svg';
import './App.css';
import { Routes, Route,Link} from 'react-router-dom'
import Homepage from './pages/Homepage';
import Contact from './pages/Contact';
import News from './pages/News';
import ProductDetail from './pages/ProductDetail';
import Product from './pages/Product';




function App() {
  return (
  
      <Routes>
        <Route path='/' element={<Homepage />} />
        <Route path='/contact' element={<Contact />} />
        <Route path='/news' element={<News />} />
        <Route path='/products' element= {<Product />} />
        <Route path='/products/:id' element={<ProductDetail />} />
    </Routes>
    
  );
}

export default App;
