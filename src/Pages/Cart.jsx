import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import ListofProducts from '../components/Data/ListOfProducts'; // Assuming same data source
import { FiShoppingCart, FiTrash2, FiMinus, FiPlus } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function Cart() {
  const navigate = useNavigate();
  const [cartItems, setCartItems] = useState([
    // Mock initial cart for demo; in real app, pull from context/Redux/localStorage
    { id: 1, quantity: 2 },
    { id: 3, quantity: 1 },
    // Replace with actual cart from props/context
  ]);

  const updateQuantity = (productId, newQuantity) => {
    if (newQuantity < 1) {
      removeFromCart(productId);
      return;
    }
    setCartItems(prev => 
      prev.map(item => 
        item.id === productId ? { ...item, quantity: newQuantity } : item
      )
    );
  };

  const removeFromCart = (productId) => {
    setCartItems(prev => prev.filter(item => item.id !== productId));
  };

  const getProductById = (id) => ListofProducts.find(p => p.id === id);

  const totalPrice = cartItems.reduce((sum, item) => {
    const product = getProductById(item.id);
    return sum + (product?.price * item.quantity || 0);
  }, 0);

  const handleCheckout = () => {
    if (cartItems.length === 0) {
      alert('Your cart is empty!');
      return;
    }
    // Proceed to checkout (e.g., payment page)
    navigate('/checkout');
    // Or integrate with payment gateway
  };

  const handleContinueShopping = () => {
    navigate('/products');
  };

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto text-center py-16">
            <FiShoppingCart className="mx-auto text-8xl text-gray-300 mb-6" />
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Your Cart is Empty</h2>
            <p className="text-gray-600 mb-8">Looks like you haven't added any medicines yet.</p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleContinueShopping}
              className="bg-green-600 hover:bg-green-700 text-white font-bold py-3 px-8 rounded-full transition duration-300"
            >
              Continue Shopping
            </motion.button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Cart Items List */}
          <div className="flex-1 lg:max-w-2xl">
            <h1 className="text-3xl font-bold text-gray-900 mb-6">Your Cart</h1>
            <div className="space-y-4">
              {cartItems.map((item) => {
                const product = getProductById(item.id);
                if (!product) return null;
                return (
                  <motion.div
                    key={item.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white rounded-xl p-6 shadow-sm border border-gray-200"
                  >
                    <div className="flex items-center gap-4">
                      <img 
                        src={product.image_url} 
                        alt={product.name} 
                        className="w-20 h-20 object-contain rounded-lg bg-gray-50"
                      />
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 truncate">{product.name}</h3>
                        <p className="text-sm text-gray-500 truncate">{product.description}</p>
                        <p className="text-sm font-bold text-blue-600">₹{product.price}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        {/* Quantity Controls */}
                        <div className="flex items-center bg-gray-100 rounded-full p-1">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                          >
                            <FiMinus className="text-sm" />
                          </button>
                          <span className="px-4 font-semibold text-sm">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-2 hover:bg-gray-200 rounded-full transition-colors"
                          >
                            <FiPlus className="text-sm" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.id)}
                          className="p-2 text-red-500 hover:bg-red-50 rounded-full transition-colors"
                        >
                          <FiTrash2 className="text-lg" />
                        </button>
                      </div>
                    </div>
                    <p className="text-sm text-gray-600 mt-2">
                      Subtotal: ₹{product.price * item.quantity}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <div className="lg:w-80 self-start sticky top-8">
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
              <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                <FiShoppingCart />
                Order Summary
              </h3>
              <div className="space-y-3 mb-6">
                <div className="flex justify-between text-sm text-gray-600">
                  <span>Items: {cartItems.reduce((sum, item) => sum + item.quantity, 0)}</span>
                  <span>{cartItems.length} types</span>
                </div>
                <div className="flex justify-between text-lg font-semibold text-gray-900">
                  <span>Total:</span>
                  <span>₹{totalPrice}</span>
                </div>
                {/* Add discount/tax if needed */}
                <div className="pt-4 border-t border-gray-200">
                  <p className="text-xs text-gray-500">Free delivery on orders over ₹500</p>
                </div>
              </div>
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={handleCheckout}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 px-6 rounded-xl transition duration-300 text-sm"
              >
                Proceed to Checkout
              </motion.button>
              <button
                onClick={handleContinueShopping}
                className="w-full mt-3 text-green-600 hover:bg-green-50 font-semibold py-3 px-6 rounded-xl transition duration-300 text-sm border border-green-600"
              >
                Continue Shopping
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}