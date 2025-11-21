import React from 'react';
import { FaStar, FaRegHeart, FaShoppingCart, FaArrowRight } from 'react-icons/fa';
import { GiMedicinePills } from 'react-icons/gi';

export default function PharmacyProductsSection() {
  // Enhanced product data
  const featuredProducts = [
    {
      id: 1,
      name: "Multivitamin Supreme",
      category: "Immunity Boosters",
      price: 24.99,
      discount: 19.99,
      rating: 4.8,
      image: "https://www.wizbiker.com/image/cache/catalog/Products/Steadfast/steadfast-nutrition-wellness-multivitamin-90-capsule-1000x1000.jpg",
      tag: "BESTSELLER"
    },
    {
      id: 2,
      name: "Advanced Pain Relief Cream",
      category: "Topical Analgesics",
      price: 12.99,
      discount: 9.99,
      rating: 4.5,
      image: "https://m.media-amazon.com/images/I/818-fTYK5dL.jpg",
      tag: "NEW"
    },
    {
      id: 3,
      name: "Probiotic Digestive Aid",
      category: "Gut Health",
      price: 29.99,
      discount: 24.99,
      rating: 4.9,
      image: "https://m.media-amazon.com/images/I/51OKVoFArrL._AC_UF1000,1000_QL80_.jpg",
      tag: "LIMITED"
    }
  ];

  // Enhanced health tips
  const healthTips = [
    {
      title: "Managing Seasonal Allergies",
      excerpt: "Learn which antihistamines work best for your symptoms",
      icon: <GiMedicinePills className="text-green-600 text-2xl" />,
      readTime: "3 min read"
    },
    {
      title: "Proper Medicine Storage",
      excerpt: "Why bathroom cabinets are the worst place for medications",
      icon: <GiMedicinePills className="text-green-600 text-2xl" />,
      readTime: "5 min read"
    },
    {
      title: "Vitamin D Deficiency",
      excerpt: "Why 50% of adults are deficient and how to fix it",
      icon: <GiMedicinePills className="text-green-600 text-2xl" />,
      readTime: "4 min read"
    }
  ];

  return (
    <section className="py-16 bg-white">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Featured Products Section */}
        <div className="mb-20">
          <div className="flex flex-col md:flex-row justify-between items-center mb-12">
            <div className="text-center md:text-left mb-6 md:mb-0">
              <h2 className="text-3xl font-bold text-gray-800">
                Featured <span className="text-green-600">Products</span>
              </h2>
              <p className="text-gray-600 mt-2">Quality healthcare products for your needs</p>
            </div>
            <button className="border-2 border-green-600 text-green-600 hover:bg-green-50 px-6 py-2 rounded-full transition-colors duration-300 font-medium">
              View All Products
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <div 
                key={product.id} 
                className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300 border border-gray-100"
              >
                {/* Product Image */}
                <div className="relative pt-[100%] bg-gray-50">
                  <img 
                    src={product.image_url} 
                    alt={product.name}
                    className="absolute top-0 left-0 w-full h-full object-contain p-6"
                    loading="lazy"
                  />
                  {/* Product Badges */}
                  <div className="absolute top-4 left-4 flex flex-col space-y-2">
                    {product.discount && (
                      <span className="bg-green-600 text-white text-xs font-bold px-3 py-1 rounded-full">
                        SAVE ₹{(product.price - product.discount).toFixed(2)}
                      </span>
                    )}
                    {product.tag && (
                      <span className={`${
                        product.tag === "NEW" ? "bg-blue-500" : 
                        product.tag === "BESTSELLER" ? "bg-amber-500" : "bg-purple-500"
                      } text-white text-xs font-bold px-3 py-1 rounded-full`}>
                        {product.tag}
                      </span>
                    )}
                  </div>
                  <button className="absolute top-4 right-4 p-2 bg-white rounded-full shadow-md hover:bg-red-50 transition-colors">
                    <FaRegHeart className="text-gray-500 hover:text-red-500" />
                  </button>
                </div>

                {/* Product Info */}
                <div className="p-5">
                  <span className="text-xs font-medium text-green-600 uppercase tracking-wider">
                    {product.category}
                  </span>
                  <h3 className="text-lg font-bold text-gray-800 mt-1 mb-2 line-clamp-2">
                    {product.name}
                  </h3>
                  <div className="flex items-center mb-3">
                    <div className="flex mr-2">
                      {[...Array(5)].map((_, i) => (
                        <FaStar 
                          key={i} 
                          className={`${
                            i < Math.floor(product.rating) ? "text-amber-400" : "text-gray-200"
                          } text-sm`} 
                        />
                      ))}
                    </div>
                    <span className="text-xs text-gray-500">({product.rating})</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <div>
                      {product.discount ? (
                        <>
                          <span className="text-xl font-bold text-green-600">₹{product.discount}</span>
                          <span className="text-sm text-gray-400 line-through ml-2">₹{product.price}</span>
                        </>
                      ) : (
                        <span className="text-xl font-bold text-green-600">₹{product.price}</span>
                      )}
                    </div>
                    <button className="bg-green-600 hover:bg-green-700 text-white p-3 rounded-full transition-transform hover:scale-110">
                      <FaShoppingCart className="text-sm" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Health Tips Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800">
              Health <span className="text-green-600">Tips</span> & Advice
            </h2>
            <p className="text-gray-600 mt-2 max-w-2xl mx-auto">
              Expert recommendations for your wellbeing
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {healthTips.map((tip, index) => (
              <div 
                key={index} 
                className="bg-white border border-gray-200 rounded-xl p-6 hover:shadow-md transition-shadow duration-300"
              >
                <div className="flex flex-col h-full">
                  <div className="flex items-start gap-4">
                    <div className="bg-green-100 p-3 rounded-full flex-shrink-0">
                      {tip.icon}
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-gray-800 mb-2">{tip.title}</h3>
                      <p className="text-gray-600">{tip.excerpt}</p>
                    </div>
                  </div>
                  <div className="mt-auto pt-4 flex justify-between items-center">
                    <span className="text-xs text-gray-500">{tip.readTime}</span>
                    <button className="text-green-600 hover:text-green-700 font-medium text-sm flex items-center gap-1">
                      Read more <FaArrowRight className="text-xs" />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}