import React from 'react'
import Navbar from './components/Navbar'
import ProductListing from './pages/ProductListing'
import ProductDetail from './pages/ProductDetail'
import Cart from './pages/Cart'
import Checkout from './pages/Checkout'
import Footer from './components/footer'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { ToastContainer, toast, Bounce } from "react-toastify";

function App() {

  return (
    <>
      <Router>
        <ToastContainer
          position="top-right"
          autoClose={1500}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="dark"
          transition={Bounce}
        />
        <div className='min-h-screen bg-gray-950 font-sans'>
          <Navbar />

          <Routes>
            <Route path='/' element={<ProductListing />} />
            <Route path='/product/:category/:name/:id' element={<ProductDetail />} />
            <Route path='/cart' element={<Cart />} />
            <Route path='/checkout' element={<Checkout />} />
          </Routes>

          <Footer />
        </div >
      </Router>
    </>
  )
}

export default App
