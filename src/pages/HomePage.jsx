import React, { useEffect, useState } from 'react';
import axios from 'axios';
import ProductCard from '../components/ProductCard';
import ProductSlider from '../components/ProductSlider';
import { Loader2, AlertCircle, Info, Search, X, Layers } from 'lucide-react';
import { mockProducts } from '../data/products';

const HomePage = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLiveApi, setIsLiveApi] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get('https://dummyjson.com/products?limit=24');
        const mappedProducts = response.data.products.map(p => ({
          id: p.id,
          title: p.title,
          price: p.price,
          description: p.description,
          category: p.category,
          image: p.thumbnail,
          rating: { rate: p.rating, count: Math.floor(Math.random() * 200) + 20 }
        }));
        setProducts(mappedProducts);
        setError(null);
        setIsDemoMode(false);
        setIsLiveApi(true);
      } catch (err) {
        console.error('Primary API (DummyJSON) failed:', err);
        setProducts(mockProducts);
        setIsDemoMode(true);
        setIsLiveApi(false);
        setError('The product service is currently offline. Viewing in Demo Mode.');
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  const categories = ['All', ...new Set(products.map(p => p.category))];

  const filteredProducts = products.filter(product => {
    const matchesSearch = product.title.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'All' || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="flex flex-col min-h-screen animate-fade-in">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-brand-900 via-brand-800 to-brand-600 py-20 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-white mb-6">
            Discover Premium Goods
          </h1>
          <p className="text-brand-100 text-lg md:text-xl max-w-2xl mx-auto mb-8">
            Upgrade your lifestyle with our curated collection of electronics, fashion, and accessories.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <main className="flex-1 max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12">
        {!loading && !error && products.length > 0 && (
          <ProductSlider products={products.slice(0, 8)} />
        )}

        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8 mt-12">
          <div>
            <h2 className="text-2xl font-bold text-gray-900 tracking-tight">Featured Products</h2>
            <p className="text-gray-500 text-sm mt-1">Found {filteredProducts.length} items</p>
          </div>
          
          <div className="relative flex-1 max-w-md group">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-brand-600 transition-colors" size={20} />
            <input 
              type="text" 
              placeholder="Search products..." 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-10 py-3 bg-white border border-gray-200 rounded-2xl focus:ring-2 focus:ring-brand-500 focus:border-transparent outline-none transition-all shadow-sm"
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 p-1"
              >
                <X size={16} />
              </button>
            )}
          </div>
          
          {isDemoMode && (
            <div className="flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-sm font-medium animate-pulse self-start md:self-center">
              <Info size={14} />
              Demo Mode
            </div>
          )}
          {isLiveApi && (
            <div className="flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-sm font-medium self-start md:self-center">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              Live Mode
            </div>
          )}
        </div>

        {/* Categories */}
        <div className="flex items-center gap-3 overflow-x-auto pb-4 mb-8 no-scrollbar scroll-smooth">
          <Layers size={18} className="text-gray-400 flex-shrink-0" />
          {categories.map(category => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-5 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all duration-300 border
                ${selectedCategory === category 
                  ? 'bg-brand-600 text-white border-brand-600 shadow-md ring-2 ring-brand-100' 
                  : 'bg-white text-gray-600 border-gray-100 hover:border-brand-200 hover:bg-gray-50 shadow-sm'
                }`}
            >
              {category.charAt(0).toUpperCase() + category.slice(1)}
            </button>
          ))}
        </div>

        {error && isDemoMode && !searchQuery && selectedCategory === 'All' && (
          <div className="mb-8 flex items-center gap-3 bg-blue-50 text-blue-700 p-4 rounded-xl border border-blue-100 shadow-sm sm:max-w-max mx-auto sm:mx-0">
            <AlertCircle size={20} className="flex-shrink-0" />
            <p className="text-sm font-medium">{error}</p>
          </div>
        )}

        {loading ? (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="animate-spin text-brand-600 mb-4" size={48} />
            <p className="text-gray-500 font-medium">Loading amazing products...</p>
          </div>
        ) : error ? (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 text-center shadow-sm">
            {error}
          </div>
        ) : filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
            <div className="bg-gray-100 p-6 rounded-full mb-6">
              <Search size={48} className="text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-8 max-w-xs">We couldn't find anything matching your criteria. Try adjusting your search or filters.</p>
            <button 
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="btn-secondary"
            >
              Reset all filters
            </button>
          </div>
        )}
      </main>
    </div>
  );
};

export default HomePage;
