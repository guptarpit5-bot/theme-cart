import {Routes, Route} from "react-router-dom"
import counter from './components/counter.jsx'

//pages
import Cartpage from './pages/cart.jsx'
import Home from './pages/home.jsx'
import Navbar from './components/nav.jsx'
import BeautyProducts from './pages/beauty.jsx'

//css
import './css/home.css'
import './css/cart.css'
import './css/nav.css'

const products = [
    {
      id: 1,
      "name": "Product 1",
      img: "/img/photo13.webp",
      "price":"₹499"
    },
    {
      id: 2,
      "name": "Product 2",
      img: "/img/photo14.webp",
      "price":"₹599"
    },
    {
      id: 3,
      "name": "Product 3",
      img: "/img/photo15.jpg",
      "price":"₹399"
    },
    {
      id: 4,
      "name": "Product 4",
      img: "/img/photo16.jpg",
      "price":"₹699"
    },
    {
      id: 5,
      "name": "Product 5",
      img: "/img/photo15.jpg",
      "price":"₹499"
    },
]


function App(){
  return (
    <>
    <Navbar />
    <Routes>
      <Route path="/" element={<Home products={products} />} />
      <Route path="/counter" element={<counter />} />
      <Route path="/cart"  element={<Cartpage />} />
      <Route path="/beauty" element={<BeautyProducts />} />
    </Routes>
    </>
  )
}

export default App