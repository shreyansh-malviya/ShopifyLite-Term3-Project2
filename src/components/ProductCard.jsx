import React from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../hooks/useCart';
import { useWishlist } from '../hooks/useWishlist';
import { FiShoppingCart, FiHeart } from 'react-icons/fi';
import { FaStar } from 'react-icons/fa';

const ProductCard = ({ product }) => {
    const { addToCart } = useCart();
    const { toggleWishlist, isInWishlist } = useWishlist();
    const isWishlisted = isInWishlist(product.id);

    return (
        <div className="bg-white border border-gray-100 rounded-lg shadow-sm hover:shadow-md transition-shadow flex flex-col h-full overflow-hidden">
            <div className="relative w-full h-[280px] bg-pink-50 border-b border-gray-50 flex items-center justify-center p-6">
                <Link to={`/products/${product.id}`} className="w-full h-full flex items-center justify-center">
                    <img
                        src={product.image}
                        alt={product.title}
                        className="w-auto h-full max-h-[220px] object-contain mix-blend-multiply"
                    />
                </Link>
                <button
                    onClick={() => toggleWishlist(product)}
                    className={`absolute top-3 right-3 p-2 rounded-full shadow-sm transition-colors ${isWishlisted ? 'bg-brand-pink text-brand-blue' : 'bg-white text-gray-300 hover:text-red-500'
                        }`}
                    title={isWishlisted ? "Remove from Wishlist" : "Add to Wishlist"}
                >
                    <FiHeart className={isWishlisted ? "fill-current w-5 h-5" : "w-5 h-5"} />
                </button>
            </div>

            <div className="p-5 flex flex-col flex-grow bg-gray-50/50">
                <span className="text-xs font-bold text-brand-blue uppercase tracking-widest mb-2 truncate">
                    {product.category}
                </span>
                <Link to={`/products/${product.id}`} className="hover:text-brand-blue transition-colors">
                    <h3 className="font-semibold text-gray-900 text-sm mb-2 truncate" title={product.title}>
                        {product.title}
                    </h3>
                </Link>

                <div className="flex items-center mb-4">
                    <FaStar className="text-yellow-400 w-4 h-4 mr-1" />
                    <span className="text-sm text-gray-700 font-medium">{product.rating?.rate}</span>
                    <span className="text-xs text-gray-400 ml-1">({product.rating?.count})</span>
                </div>

                <div className="mt-auto flex items-center justify-between border-t border-gray-200 pt-4">
                    <span className="text-xl font-bold text-gray-900">₹{product.price.toFixed(2)}</span>
                    <button
                        onClick={() => addToCart(product)}
                        className="flex items-center justify-center bg-brand-pink text-brand-blue hover:bg-opacity-80 transition-colors px-3 py-2 rounded font-medium text-sm gap-2"
                    >
                        <FiShoppingCart className="w-4 h-4" />
                        Add
                    </button>
                </div>
            </div>
        </div>
    );
};

export default ProductCard;
