import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingCart, Store } from 'lucide-react';
import { useCart } from '../context/CartContext';

const Navbar = () => {
  const { cartCount } = useCart();

  return (
    <header className="sticky top-0 z-50 glass">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-brand-600 text-white p-2 rounded-xl group-hover:bg-brand-700 transition">
              <Store size={24} />
            </div>
            <span className="font-bold text-xl tracking-tight text-gray-900">
              Nexus<span className="text-brand-600">Mart</span>
            </span>
          </Link>
          <h1>Khushbu</h1>
          <nav className="flex items-center gap-6">
            <Link to="/contact" className="text-gray-600 hover:text-brand-600 font-medium transition">
              Contact
            </Link>
            <Link to="/cart" className="relative p-2 text-gray-600 hover:text-brand-600 transition">
              <ShoppingCart size={24} />
              {cartCount > 0 && (
                <span className="absolute top-0 right-0 inline-flex items-center justify-center px-2 py-1 text-xs font-bold leading-none text-white transform translate-x-1/2 -translate-y-1/4 bg-red-500 rounded-full animate-fade-in">
                  {cartCount > 99 ? '99+' : cartCount}
                </span>
              )}
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
