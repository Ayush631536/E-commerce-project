import { StrictMode, useState } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import ShopContextProvider from './context/ShopContext.jsx'
import all_product from './assets/all_products.js'

createRoot(document.getElementById('root')).render(

<ShopContextProvider>
  <App />
</ShopContextProvider>

)
