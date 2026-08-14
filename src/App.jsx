import React from 'react'
import Navbar from './components/Navbar/Navbar'
import { BrowserRouter, Route, Router, Routes } from 'react-router-dom'
import Shop from './pages/Shop'
import ShopCategory from './pages/ShopCategory'
import Product from './pages/Product'
import Cart from './pages/Cart'
import LoginSignup from './pages/LoginSignup'
import Footer from './components/Footer/Footer'
import men_banner from './assets/men_banner.jpg'
import women_banner from './assets/women_banner_2.jpg'
import kid_banner from './assets/kid_banner.jpg'

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Navbar />
        <Routes>
          <Route path='/' element={<Shop/>}/>
          <Route path='/mens' element={<ShopCategory banner={men_banner} category={'men'}/>}/>
          <Route path='/womens' element={<ShopCategory banner={women_banner} category={'women'}/>}/>
          <Route path='/kids' element={<ShopCategory banner={kid_banner} category={'kid'}/>}/>
          <Route path='/product' element={<Product/>}/>
          <Route path='/product/:productId' element={<Product/>}/>
          <Route path='/cart' element={<Cart/>}/>
          <Route path='/Login' element={<LoginSignup/>}/>
        </Routes>
        <Footer/>
      </BrowserRouter>

    </div>
  )
}

export default App
