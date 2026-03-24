import { useContext } from 'react';
import { CartContext } from '../context/CartContext';
import { toast } from 'react-toastify';

export const useWishlist = () => {
    const context = useContext(CartContext);
    if (!context) throw new Error("useWishlist must be used within a CartProvider");

    const toggleWishlistWithToast = (product) => {
        const isRemoving = context.wishlistItems.some(item => item.productId === product.id);
        context.toggleWishlist(product);
        if (isRemoving) {
            toast.info('Removed from wishlist', { autoClose: 2000, position: "bottom-right" });
        } else {
            toast.success('Added to wishlist ❤️', { autoClose: 2000, position: "bottom-right" });
        }
    };

    return {
        wishlistItems: context.wishlistItems,
        toggleWishlist: toggleWishlistWithToast,
        isInWishlist: (productId) => context.wishlistItems.some(item => item.productId === productId)
    };
};
