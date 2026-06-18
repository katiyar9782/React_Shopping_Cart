import React from 'react'
import { Link } from "react-router-dom";

import { useCart } from '../context/CartContext';

import { House, ShoppingCart } from "lucide-react";

function Navbar() {

  const { cartCount } = useCart();
  return (
    <>
      <header className="sticky top-0 z-50 bg-gray-950/95 backdrop-blur-md text-white shadow-2xl shadow-gray-950/70 border-b border-violet-900">
        <div className="container mx-auto px-4 py-4 flex justify-between items-center">
          <Link to={"/"}>
            <div className="flex items-center space-x-3 cursor-pointer">
              <House className="w-8 h-8 text-violet-400 drop-shadow-lg" />
              <h1 className="text-4xl font-extrabold tracking-widest uppercase">
                Shop<span className="text-violet-400">STORE</span>
              </h1>
            </div>
          </Link>

          <nav className="flex items-center space-x-6">
            <Link
              to={"/cart"}
              className="relative p-3 bg-violet-500/10 rounded-xl hover:bg-violet-500/20 transition duration-200 border border-violet-400/50 shadow-lg cursor-pointer"
            >
              <ShoppingCart className="w-6 h-6 text-violet-400" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-violet-600 text-white text-xs font-bold rounded-full px-2 py-0.5">
                  {cartCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </header>
    </>
  )
}

export default Navbar
