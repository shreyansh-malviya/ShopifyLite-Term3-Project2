import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';

export const useCart = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useCart must be used within a CartProvider");

    const cartTotal = context.cartItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
    const cartItemCount = context.cartItems.reduce((acc, item) => acc + item.quantity, 0);

    const addToCartWithToast = (product, quantity = 1) => {
        context.addToCart(product, quantity);
        toast.success('Added to cart!', { autoClose: 2000, position: "bottom-right" });
    };

    const removeFromCartWithToast = (productId) => {
        context.removeFromCart(productId);
        toast.info('Removed from cart', { autoClose: 2000, position: "bottom-right" });
    };

    return {
        cartItems: context.cartItems,
        addToCart: addToCartWithToast,
        removeFromCart: removeFromCartWithToast,
        updateQuantity: context.updateQuantity,
        clearCart: context.clearCart,
        cartTotal,
        cartItemCount
    };
};
