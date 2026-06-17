import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { CustomNavbar } from './components/CustomNavbar.jsx'
import { Carousel } from './components/Carousel.jsx'
import { Products } from './products/Products.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    {/* <CustomNavbar />
    <Carousel /> */}
    <Products />
  </StrictMode>,
)
