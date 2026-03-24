import React from 'react';
import { Link } from 'react-router-dom';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';

const Layout = ({ children }) => {
    const { cartItemCount } = useCart();
    const { wishlistItems } = useWishlist();

    return (
        <div className="min-h-screen flex flex-col font-sans bg-brand-bg text-gray-800">
            <header className="bg-brand-pink sticky top-0 z-50 py-4 shadow-sm border-b border-brand-pink w-full flex justify-center">
                <div className="w-full px-4 sm:px-6 lg:px-8 flex justify-between items-center">
                    <Link to="/" className="text-2xl font-bold text-gray-900 tracking-tight flex items-center gap-2">
                        <span>Shopify<span className="text-brand-blue">Lite</span></span>
                    </Link>
                    <nav className="hidden md:flex gap-8">
                        <Link to="/" className="text-gray-900 hover:text-brand-blue font-semibold transition-colors">Home</Link>
                        <Link to="/products" className="text-gray-900 hover:text-brand-blue font-semibold transition-colors">Shop</Link>
                    </nav>
                    <div className="flex items-center gap-6">
                        <Link to="/wishlist" className="relative text-gray-900 hover:text-red-600 transition-colors">
                            <FiHeart className="w-6 h-6" />
                            {wishlistItems.length > 0 && (
                                <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                    {wishlistItems.length}
                                </span>
                            )}
                        </Link>
                        <Link to="/cart" className="relative text-gray-900 hover:text-brand-blue transition-colors">
                            <FiShoppingCart className="w-6 h-6" />
                            {cartItemCount > 0 && (
                                <span className="absolute -top-2 -right-2 bg-brand-blue text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold">
                                    {cartItemCount}
                                </span>
                            )}
                        </Link>
                    </div>
                </div>
            </header>
            <main className="flex-grow w-full flex justify-center">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    {children}
                </div>
            </main>
            <footer className="bg-gray-800 text-white py-12 mt-auto w-full flex justify-center">
                <div className="w-full px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
                    <div className="flex flex-col gap-2 text-center md:text-left">
                        <h3 className="text-2xl font-bold text-brand-pink tracking-tight">Shopify<span className="text-white">Lite</span></h3>
                        <p className="text-sm text-gray-400">copyright@Shreyansh 2026</p>
                    </div>
                    <div className="flex flex-wrap justify-center gap-6">
                        <Link to="/" className="text-gray-300 hover:text-brand-pink font-medium transition-colors">Home</Link>
                        <Link to="/products" className="text-gray-300 hover:text-brand-pink font-medium transition-colors">Shop</Link>
                        <Link to="/cart" className="text-gray-300 hover:text-brand-pink font-medium transition-colors">Cart</Link>
                        <Link to="/wishlist" className="text-gray-300 hover:text-brand-pink font-medium transition-colors">Wishlist</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Layout;
