import React, { createContext, useState } from 'react';

export const CartContext = createContext();

export const CartProvider = ({ children }) => {
    const [cartItems, setCartItems] = useState([]);
    const [wishlistItems, setWishlistItems] = useState([]);

    const addToCart = (product, quantity = 1) => {
        setCartItems((prev) => {
            const existing = prev.find(item => item.productId === product.id);
            if (existing) {
                return prev.map(item => item.productId === product.id ? { ...item, quantity: item.quantity + quantity } : item);
            }
            return [...prev, { productId: product.id, product, quantity, price: product.price }];
        });
    };

    const removeFromCart = (productId) => {
        setCartItems((prev) => prev.filter(item => item.productId !== productId));
    };

    const updateQuantity = (productId, quantity) => {
        if (quantity <= 0) return removeFromCart(productId);
        setCartItems((prev) => prev.map(item => item.productId === productId ? { ...item, quantity } : item));
    };

    const clearCart = () => setCartItems([]);

    const toggleWishlist = (product) => {
        setWishlistItems((prev) => {
            const exists = prev.find(item => item.productId === product.id);
            if (exists) {
                return prev.filter(item => item.productId !== product.id);
            }
            return [...prev, { productId: product.id, product }];
        });
    };

    return (
        <CartContext.Provider value={{
            cartItems, addToCart, removeFromCart, updateQuantity, clearCart,
            wishlistItems, toggleWishlist
        }}>
            {children}
        </CartContext.Provider>
    );
};
