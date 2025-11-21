import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import ListofProducts from '../components/Data/ListOfProducts';
import { FiShoppingCart } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function ProductCard() {
  const [searchParams] = useSearchParams();
  const searchQuery = searchParams.get('search') || '';
  const [cartItems, setCartItems] = useState([]); // Array for list of order items (product IDs)

  // Filter products based on search query
  const filteredProducts = ListofProducts.filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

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

  const totalPrice = cartItems.reduce((sum, id) => {
    const item = ListofProducts.find(p => p.id === id);
    return sum + (item?.price || 0);
  }, 0);

  const handleCheckout = () => {
    // Handle checkout logic, e.g., navigate to checkout page or open modal
    alert(`Proceeding to checkout with ${cartItems.length} medicines (Total: ₹${totalPrice})`);
    // Or integrate with your routing/state management
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="container mx-auto px-4 flex gap-6">
        {/* Main Product Grid */}
        <div className="flex-1">
          {/* Search Header if query exists */}
          {searchQuery && (
            <div className="mb-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <h2 className="text-lg font-semibold text-blue-800">
                Search Results for "{searchQuery}" ({filteredProducts.length} items)
              </h2>
              <a 
                href="/products"
                className="text-sm text-blue-600 hover:underline mt-1 inline-block"
              >
                Clear search
              </a>
            </div>
          )}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <div 
                key={product.id}
                className="group flex flex-col p-4 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border border-gray-100 hover:border-blue-100 relative"
              >
                {/* Product Image */}
                <div className="mb-3 w-full aspect-square overflow-hidden rounded-lg bg-gray-50 flex items-center justify-center p-2">
                  <img 
                    src={product.image_url} 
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
                      href="#"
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
          {filteredProducts.length === 0 && searchQuery && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No medicines found for "{searchQuery}". Try a different search.</p>
            </div>
          )}
        </div>

        {/* Sidebar - Cart Summary */}
        <div className="w-80 hidden lg:block sticky top-8 self-start">
          <div className={`p-6 rounded-xl shadow-sm border border-gray-100 ${cartItems.length > 0 ? 'bg-white' : 'bg-gray-50'}`}>
            <div className="flex items-center gap-2 mb-4">
              <FiShoppingCart className="text-xl text-blue-600" />
              <h3 className="text-lg font-semibold text-gray-900">
                Cart
                <span className="ml-2 bg-blue-100 text-blue-800 text-xs font-medium px-2 py-1 rounded-full">
                  {cartItems.length} Medicines Added
                </span>
              </h3>
            </div>

            {cartItems.length > 0 ? (
              <>
                <div className="space-y-2 mb-6 max-h-64 overflow-y-auto">
                  {cartItems.map((itemId) => {
                    const item = ListofProducts.find(p => p.id === itemId);
                    return (
                      <div key={itemId} className="flex justify-between items-center text-sm text-gray-700 py-1">
                        <span className="truncate">{item?.name}</span>
                        <span className="font-medium text-blue-600">₹{item?.price}</span>
                      </div>
                    );
                  })}
                </div>
                <div className="border-t border-gray-200 pt-4">
                  <div className="flex justify-between text-sm font-semibold text-gray-900 mb-4">
                    <span>Total:</span>
                    <span>₹{totalPrice}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={handleCheckout}
                    className="w-full bg-blue-600 text-white py-3 px-4 rounded-md font-medium text-sm hover:bg-blue-700 transition-colors duration-200"
                  >
                    Proceed to Checkout
                  </motion.button>
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FiShoppingCart className="mx-auto text-4xl mb-2 opacity-50" />
                <p className="text-sm">No medicines added yet</p>
                <p className="text-xs">Add items to see your cart</p>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Mobile Cart Summary - Bottom Sheet Placeholder */}
      {/* For mobile, you could add a bottom fixed bar or modal; keeping simple for now */}
      {cartItems.length > 0 && (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 z-50">
          <div className="flex justify-between items-center">
            <span className="font-semibold text-gray-900">
              {cartItems.length} Medicines - ₹{totalPrice}
            </span>
            <motion.button
              whileTap={{ scale: 0.95 }}
              onClick={handleCheckout}
              className="bg-blue-600 text-white py-2 px-4 rounded-md font-medium text-sm"
            >
              Checkout
            </motion.button>
          </div>
        </div>
      )}
    </div>
  )
}