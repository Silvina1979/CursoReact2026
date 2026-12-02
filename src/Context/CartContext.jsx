/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useState } from "react";

export const CartContext = createContext();

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart debe ser usado dentro de un CartProvider");
  }
  return context;
};

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  // Agregar producto al carrito o incrementar cantidad si ya existe
  const addToCart = (product, quantity) => {
    const itemInCart = cart.find((item) => item.id === product.id);
    const cantidad = Number(quantity);
    const stock = Number(product.stock);
    const cantidadActual = itemInCart?.quantity ?? 0;

    if (
      !Number.isInteger(cantidad) ||
      cantidad <= 0 ||
      !Number.isInteger(stock) ||
      cantidadActual + cantidad > stock
    ) {
      return false;
    }

    if (itemInCart) {
      setCart((prevCart) =>
        prevCart.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + cantidad }
            : item,
        ),
      );
    } else {
      setCart((prevCart) => [...prevCart, { ...product, quantity: cantidad }]);
    }

    return true;
  };

  const removeFromCart = (productId) => {
    setCart((prevCart) => prevCart.filter((item) => item.id !== productId));
  };

  // Vaciar carrito
  const clearCart = () => {
    setCart([]);
  };

  // Obtener cantidad total de unidades para el badge del Navbar
  const getCartQuantity = () => {
    return cart.reduce((acc, item) => acc + item.quantity, 0);
  };

  // Obtener precio total del carrito
  const getCartTotal = () => {
    return cart.reduce((acc, item) => acc + item.precio * item.quantity, 0);
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        getCartQuantity,
        getCartTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
