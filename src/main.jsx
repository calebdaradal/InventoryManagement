import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import Dashboard from './components/dashboard.jsx'
import Categories from './components/categories.jsx'
import Products from './components/products.jsx'
import Sidebar from './components/sidebar.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <div className="w-full h-full flex items-center justify-center">
      <div className="w-sm h-screen primaryBGColor">
          <Sidebar />
      </div>
      <div className="w-full h-screen overflow-hidden p-10">
          <Dashboard />
          <Categories />  
          <Products />
      </div>
    </div>
    
    
  </StrictMode>,
)
