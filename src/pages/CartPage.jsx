import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Trash2, Plus, Minus, ArrowRight, ShoppingBag } from 'lucide-react';

const CartPage = () => {
  const { cartItems, updateQuantity, removeFromCart, cartTotal } = useCart();

  const SHIPPING_COST = 5.99;
  const TAX_RATE = 0.08; // 8%
  const tax = cartTotal * TAX_RATE;
  const total = cartTotal > 0 ? cartTotal + tax + SHIPPING_COST : 0;
  const Navigate = useNavigate()

  if (cartItems.length === 0) {
    return (
      <main className="flex flex-col items-center justify-center min-h-[60vh] max-w-7xl mx-auto px-4 py-12 animate-fade-in text-center">
        <div className="bg-brand-50 p-6 rounded-full mb-6">
          <ShoppingBag size={64} className="text-brand-300" />
        </div>
        <h2 className="text-2xl font-bold text-gray-900 mb-2">Your cart is empty</h2>
        <p className="text-gray-500 mb-8 max-w-sm">Looks like you haven't added any items to the cart yet.</p>
        <Link to="/" className="btn-primary">
          Start Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Shopping Cart</h1>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-4">
          {cartItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl p-4 sm:p-6 shadow-sm border border-gray-100 flex flex-col sm:flex-row items-center gap-6">
              <div className="w-24 h-24 flex-shrink-0 bg-white p-2 rounded-xl flex items-center justify-center mix-blend-multiply">
                <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
              </div>

              <div className="flex-1 text-center sm:text-left w-full sm:w-auto">
                <Link to={`/product/${item.id}`} className="text-lg font-semibold text-gray-900 hover:text-brand-600 line-clamp-1 mb-1">
                  {item.title}
                </Link>
                <div className="text-brand-600 font-bold">${item.price.toFixed(2)}</div>
              </div>

              <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                <div className="flex items-center gap-3 bg-gray-50 rounded-xl max-w-max">
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity - 1)}
                    className="p-2 text-gray-500 hover:text-brand-600 hover:bg-gray-100 rounded-lg transition"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="font-medium w-4 text-center">{item.quantity}</span>
                  <button
                    onClick={() => updateQuantity(item.id, item.quantity + 1)}
                    className="p-2 text-gray-500 hover:text-brand-600 hover:bg-gray-100 rounded-lg transition"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <button
                  onClick={() => removeFromCart(item.id)}
                  className="p-3 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-xl transition"
                  title="Remove from cart"
                >
                  <Trash2 size={20} />
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-4">
          <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 sticky top-24">
            <h2 className="text-lg font-bold text-red-600 mb-6">hello</h2>

            <div className="space-y-4 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Subtotal</span>
                <span>${cartTotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Shipping estimate</span>
                <span>${SHIPPING_COST.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Tax estimate</span>
                <span>${tax.toFixed(2)}</span>
              </div>
              <div className="border-t border-gray-100 pt-4 flex justify-between font-bold text-lg text-gray-900">
                <span>Total</span>
                <span>${total.toFixed(2)}</span>
              </div>
            </div>

            {/* <Link to="/billing" className="w-full py-4 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 rounded-full shadow-xl shadow-blue-100/50 hover:shadow-2xl hover:shadow-blue-200/50 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group">
              Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </Link> */}

            <button onClick={() => Navigate("/billing")} className="w-full py-4 text-lg font-bold text-white bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 rounded-full shadow-xl shadow-blue-100/50 hover:shadow-2xl hover:shadow-blue-200/50 hover:-translate-y-1 active:scale-[0.98] transition-all duration-300 flex items-center justify-center gap-2 group">
              Checkout <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </main>
  );
};

export default CartPage;
