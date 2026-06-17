import { createContext, useContext, useState, useEffect, useMemo } from 'react'
import { initialProducts } from '../data/Product';
import { ToastContainer, toast, Bounce } from "react-toastify";

const CartContext = createContext();




export const CartProvider = (props) => {
  const products = initialProducts;



  const [cart, setCart] = useState([]);


  const addToCart = (product) => {
    toast.success("Item Added to Cart", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingProductIndex = prevCart.findIndex((item) => item.id === product.id);

      console.log(existingProductIndex);


      if (existingProductIndex !== -1) {
        const updatedCart = [...prevCart];
        updatedCart[existingProductIndex].quantity += 1;
        return updatedCart;
      } else {
        return [...prevCart, { ...product, quantity: 1 }];
      }
    });
  }

  const removeFromCart = (productId) => {
    toast.success("Item Remove From Cart", {
      position: "top-right",
      autoClose: 1500,
      hideProgressBar: false,
      closeOnClick: false,
      pauseOnHover: true,
      draggable: true,
      progress: undefined,
      theme: "dark",
      transition: Bounce,
    });
    setCart((prevCart) => {
      const existingProductIndex = prevCart.findIndex((item) => item.id === productId);

      if (existingProductIndex !== -1) {
        const updatedCart = [...prevCart];
        if (updatedCart[existingProductIndex].quantity > 1) {
          updatedCart[existingProductIndex].quantity -= 1;
          return updatedCart;
        } else {
          return prevCart.filter((item) => item.id !== productId);
        }
      }
      return prevCart;
    });
  }

  const clearCart = () => setCart([]);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () => cart.reduce((total, item) => total + item.price * item.quantity, 0),
    [cart]
  );


  useEffect(() => {
    console.log(cart);
  }, [cart]);








  return (
    <CartContext.Provider
      value={{
        products,
        addToCart,
        removeFromCart,
        cartTotal,
        clearCart,
        cart,
        cartCount
      }}
    >
      {props.children}
    </CartContext.Provider>
  )
}

export const useCart = () => useContext(CartContext);
