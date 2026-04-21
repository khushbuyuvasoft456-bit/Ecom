import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { useCart } from '../context/CartContext';
import { ArrowLeft, Star, ShoppingCart, Loader2, Info } from 'lucide-react';
import { mockProducts } from '../data/products';

const ProductDetailPage = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const { addToCart } = useCart();
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [isLiveApi, setIsLiveApi] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        // Migration: Using DummyJSON
        const response = await axios.get(`https://dummyjson.com/products/${id}`);
        const p = response.data;
        
        // Mapping DummyJSON to our schema
        const mappedProduct = {
          id: p.id,
          title: p.title,
          price: p.price,
          description: p.description,
          category: p.category,
          image: p.thumbnail,
          rating: { rate: p.rating, count: Math.floor(Math.random() * 200) + 20 }
        };
        
        setProduct(mappedProduct);
        setIsDemoMode(false);
        setIsLiveApi(true);
      } catch (err) {
        console.error('API Fetch failed for product detail:', err);
        // Fallback to mock data
        const localProduct = mockProducts.find(p => p.id === parseInt(id));
        if (localProduct) {
          setProduct(localProduct);
          setIsDemoMode(true);
          setIsLiveApi(false);
        } else {
          setError('Product not found even in local storage.');
        }
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <Loader2 className="animate-spin text-brand-600 mb-4" size={48} />
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center">
        <p className="text-red-500 mb-4">{error || 'Product not found'}</p>
        <Link to="/" className="text-brand-600 hover:underline">Go back home</Link>
      </div>
    );
  }

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <Link to="/" className="inline-flex items-center gap-2 text-gray-500 hover:text-brand-600 mb-8 transition-colors">
        <ArrowLeft size={20} /> Back to Products
      </Link>
      
      <div className="bg-white rounded-3xl p-6 md:p-12 shadow-sm border border-gray-100 relative">
        {isDemoMode && (
          <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 bg-amber-50 text-amber-700 border border-amber-200 rounded-full text-xs font-medium animate-pulse">
            <Info size={12} />
            Demo Mode
          </div>
        )}
        {isLiveApi && (
          <div className="absolute top-6 right-6 flex items-center gap-2 px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-medium">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" />
            Live Mode
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="bg-white p-8 rounded-2xl flex justify-center h-96 relative mix-blend-multiply">
            <img 
              src={product.image} 
              alt={product.title} 
              className="max-h-full w-auto object-contain hover:scale-105 transition-transform duration-500"
            />
          </div>
          
          <div className="flex flex-col">
            <span className="text-brand-600 font-semibold tracking-wider uppercase text-sm mb-2">
              {product.category}
            </span>
            <h1 className="text-3xl font-bold text-gray-900 mb-4 leading-tight">{product.title}</h1>
            
            <div className="flex items-center gap-2 mb-6">
              <div className="flex items-center text-yellow-500">
                <Star size={18} fill="currentColor" />
                <span className="ml-1 font-medium text-gray-700">{product.rating?.rate}</span>
              </div>
              <span className="text-gray-400">|</span>
              <span className="text-gray-500 text-sm">{product.rating?.count} reviews</span>
            </div>
            
            <div className="text-4xl font-extrabold text-gray-900 mb-8">
              ${product.price.toFixed(2)}
            </div>
            
            <p className="text-gray-600 leading-relaxed mb-8">
              {product.description}
            </p>
            
            <button 
              onClick={() => addToCart(product)}
              className="btn-primary w-full md:w-auto flex items-center justify-center gap-2 text-lg py-4 px-8"
            >
              <ShoppingCart size={22} /> Add to Cart
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default ProductDetailPage;
