import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { useCart } from '../hooks/useCart';
import { FiCheckCircle } from 'react-icons/fi';

const schema = yup.object().shape({
  firstName: yup.string().required('First name is required'),
  lastName: yup.string().required('Last name is required'),
  email: yup.string().email('Invalid email').required('Email is required'),
  address: yup.string().required('Address is required'),
  city: yup.string().required('City is required'),
  zip: yup.string().required('ZIP code is required'),
  cardNumber: yup.string().min(16, 'Card number must be at least 16 digits').required('Card number is required'),
  expiry: yup.string().matches(/^(0[1-9]|1[0-2])\/\d{2}$/, 'Must be MM/YY').required('Required'),
  cvv: yup.string().min(3, 'CVV must be at least 3 digits').required('Required'),
});

const Checkout = () => {
  const { cartItems, cartTotal, clearCart } = useCart();
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    setIsSuccess(true);
    clearCart();
    setTimeout(() => {
      navigate('/');
    }, 5000);
  };

  const tax = cartTotal * 0.08;
  const finalTotal = cartTotal + tax;

  if (isSuccess) {
    return (
      <div className="w-full flex flex-col items-center justify-center py-20 px-4 min-h-[60vh]">
        <div className="bg-green-100 p-6 rounded-full mb-6">
          <FiCheckCircle className="w-16 h-16 text-green-600" />
        </div>
        <h2 className="text-3xl font-bold text-gray-900 mb-4 text-center">Order Confirmed!</h2>
        <p className="text-gray-500 mb-8 max-w-md text-center">
          Thank you for your purchase. We've received your order and are processing it right away.
          You'll be redirected to the home page shortly.
        </p>
        <Link to="/" className="text-brand-blue font-semibold hover:underline">
          Return to Home now
        </Link>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="w-full flex flex-col items-center py-20 px-4 min-h-[50vh] justify-center">
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Your cart is empty</h2>
        <Link to="/products" className="text-brand-blue hover:underline font-medium text-lg">Continue shopping to checkout</Link>
      </div>
    );
  }

  return (
    <div className="w-full flex justify-center py-8 px-4 sm:px-6 lg:px-8">
      <div className="w-full">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Secure Checkout</h1>

        <div className="flex flex-col lg:flex-row gap-8">
          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sm:p-8">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-2 border-b border-gray-100">Billing & Shipping Details</h2>
              <form id="checkout-form" onSubmit={handleSubmit(onSubmit)} className="space-y-6">

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <input {...register('firstName')} placeholder="John" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.firstName ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                    {errors.firstName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.firstName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                    <input {...register('lastName')} placeholder="Doe" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.lastName ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                    {errors.lastName && <p className="text-red-500 text-xs mt-1 font-medium">{errors.lastName.message}</p>}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                  <input {...register('email')} type="email" placeholder="john.doe@example.com" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.email ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                  {errors.email && <p className="text-red-500 text-xs mt-1 font-medium">{errors.email.message}</p>}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Street Address</label>
                  <input {...register('address')} placeholder="123 Shopping Blvd" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.address ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                  {errors.address && <p className="text-red-500 text-xs mt-1 font-medium">{errors.address.message}</p>}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">City</label>
                    <input {...register('city')} placeholder="New York" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.city ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                    {errors.city && <p className="text-red-500 text-xs mt-1 font-medium">{errors.city.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">ZIP / Postal Code</label>
                    <input {...register('zip')} placeholder="10001" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.zip ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                    {errors.zip && <p className="text-red-500 text-xs mt-1 font-medium">{errors.zip.message}</p>}
                  </div>
                </div>

                <h2 className="text-xl font-bold text-gray-900 mt-10 mb-6 pt-6 border-t border-gray-100">Payment Information</h2>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">Card Number</label>
                  <input {...register('cardNumber')} placeholder="0000 0000 0000 0000" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all tracking-widest ${errors.cardNumber ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                  {errors.cardNumber && <p className="text-red-500 text-xs mt-1 font-medium">{errors.cardNumber.message}</p>}
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Expiry Date</label>
                    <input {...register('expiry')} placeholder="MM/YY" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.expiry ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                    {errors.expiry && <p className="text-red-500 text-xs mt-1 font-medium">{errors.expiry.message}</p>}
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">CVV</label>
                    <input {...register('cvv')} placeholder="123" type="password" maxLength="4" className={`w-full px-4 py-3 border rounded-lg focus:ring-2 focus:ring-brand-pink outline-none transition-all ${errors.cvv ? 'border-red-500 bg-red-50' : 'border-gray-200 bg-gray-50 hover:bg-white'}`} />
                    {errors.cvv && <p className="text-red-500 text-xs mt-1 font-medium">{errors.cvv.message}</p>}
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div className="w-full lg:w-96">
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6 sticky top-24">
              <h2 className="text-xl font-bold text-gray-900 mb-6 pb-4 border-b border-gray-100">Review Items</h2>

              <div className="space-y-4 mb-6 max-h-60 overflow-y-auto pr-2">
                {cartItems.map(item => (
                  <div key={item.productId} className="flex gap-4 items-center">
                    <img src={item.product.image} alt={item.product.title} className="w-12 h-12 object-contain bg-pink-50 rounded flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-gray-900 truncate">{item.product.title}</p>
                      <p className="text-xs text-gray-500 mt-1">Qty: {item.quantity}</p>
                    </div>
                    <span className="font-semibold text-gray-900 text-sm whitespace-nowrap">
                      ₹{(item.price * item.quantity).toFixed(2)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-3 mb-6 pt-4 border-t border-gray-100 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Subtotal</span>
                  <span className="font-semibold text-gray-900">₹{cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Estimated Tax (8%)</span>
                  <span className="font-semibold text-gray-900">₹{tax.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-gray-600">
                  <span>Shipping</span>
                  <span className="font-semibold text-green-600">Free</span>
                </div>
              </div>

              <div className="pt-4 border-t border-gray-100 mb-8">
                <div className="flex justify-between items-center text-lg">
                  <span className="font-bold text-gray-900">Total</span>
                  <span className="font-bold text-brand-blue text-2xl">₹{finalTotal.toFixed(2)}</span>
                </div>
              </div>

              <button
                type="submit"
                form="checkout-form"
                className="w-full flex items-center justify-center bg-brand-blue text-white py-4 rounded-lg font-bold text-lg hover:bg-opacity-90 transition-colors shadow-md active:transform active:scale-95"
              >
                Place Order
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
