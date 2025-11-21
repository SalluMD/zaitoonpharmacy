import React, { useState } from 'react';
import ListofProducts from '../Data/ListOfProducts';
import { FiShoppingCart } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function ProductCard() {
  const [cartItems, setCartItems] = useState([]); // Changed to array for list of order items (product IDs)

  const handleAddToCart = (productId) => {
    setCartItems(prev => {
      if (prev.includes(productId)) {
        // Remove from cart if already added (toggle behavior)
        return prev.filter(id => id !== productId);
      } else {
        // Add to cart
        return [...prev, productId];
      }
    });
    
    // You would typically dispatch to cart here
    // dispatch(addToCart(product));
  };

  const isInCart = (productId) => cartItems.includes(productId);

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
          {ListofProducts.map((product) => (
            <div 
              key={product.id}
              className="group flex flex-col p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-100 relative" // Added 'relative' for absolute positioning
            >
              {/* Product Image */}
              <div className="mb-3 w-full aspect-square overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center p-2">
                <img 
                  src={product.image} 
                  alt={product.name} 
                  className="w-full h-full object-contain group-hover:scale-105 transition-transform duration-300"
                />
              </div>

              {/* Product Details */}
              <div className="flex-grow">
                <h2 className="text-sm font-medium text-gray-900 mb-1 line-clamp-2 leading-tight">
                  {product.name}
                </h2>
                <p className="text-xs text-gray-500 mb-3 line-clamp-2">
                  {product.description}
                </p>
              </div>
              
              {/* Price and CTA */}
              <div className="flex justify-between items-center">
                <span className="text-sm font-bold text-blue-600">
                  ₹{product.price}
                </span>
                <div className="flex space-x-2">
                  <a 
                    href={product.link}
                    className="text-xs bg-blue-50 hover:bg-blue-100 text-blue-600 py-1.5 px-3 rounded-md transition-colors duration-200 font-medium"
                  >
                    View
                  </a>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    animate={{
                      backgroundColor: isInCart(product.id) ? "#10B981" : "#EFF6FF",
                      color: isInCart(product.id) ? "white" : "#3B82F6"
                    }}
                    transition={{ duration: 0.2 }}
                    onClick={() => handleAddToCart(product.id)}
                    className="text-xs py-1.5 px-3 rounded-md font-medium flex items-center gap-1"
                  >
                    <FiShoppingCart className="text-sm" />
                    {isInCart(product.id) ? 'Added' : 'Add'}
                  </motion.button>
                </div>
              </div>

              {/* Floating confirmation */}
              {isInCart(product.id) && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  className="absolute top-2 right-2 bg-green-500 text-white text-xs px-2 py-1 rounded-full"
                >
                  ✓
                </motion.div>
              )}
            </div>
          ))}
        </div>

        {/* Order Items List */}
        {cartItems.length > 0 && (
          <div className="mt-8 p-6 bg-white rounded-xl shadow-sm border border-gray-100">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Order Items ({cartItems.length})</h3>
            <ul className="space-y-2">
              {cartItems.map((itemId) => {
                const item = ListofProducts.find(p => p.id === itemId);
                return (
                  <li key={itemId} className="flex justify-between items-center text-sm text-gray-700">
                    <span>{item?.name}</span>
                    <span className="font-medium text-blue-600">₹{item?.price}</span>
                  </li>
                );
              })}
            </ul>
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                Total: ₹{cartItems.reduce((sum, id) => sum + (ListofProducts.find(p => p.id === id)?.price || 0), 0)}
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}