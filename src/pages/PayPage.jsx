import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CheckCircle, ShoppingBag, ArrowRight } from 'lucide-react';

const PayPage = () => {
    const { clearCart } = useCart();
    const location = useLocation();

    // Get order ID from the router state (set in BillingPage), or fallback
    const [orderId] = useState(() => location.state?.orderId || Math.floor(100000 + Math.random() * 900000));



    return (
        <main className="min-h-[80vh] bg-gray-50 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8 animate-fade-in py-12">
            <div className="max-w-xl w-full bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden text-center p-10 md:p-16 relative">
                {/* Decorative background */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -mt-20 w-64 h-64 rounded-full bg-green-500 opacity-20 blur-3xl pointer-events-none"></div>

                <div className="relative z-10 flex flex-col items-center">
                    <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center mb-8 shadow-inner shadow-green-200">
                        <CheckCircle size={48} className="text-green-500" />
                    </div>

                    <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 mb-4 tracking-tight">
                        Thank You!
                    </h1>

                    <h2 className="text-xl md:text-2xl font-medium text-gray-700 mb-6">
                        For Shopping With Us
                    </h2>

                    <p className="text-gray-500 mb-10 text-base md:text-lg max-w-md mx-auto leading-relaxed">
                        Your order has been successfully placed. We're processing it now and will send you a confirmation email shortly.
                    </p>

                    <div className="bg-gray-50 rounded-2xl p-6 mb-10 w-full border border-gray-100 text-left">
                        <div className="flex justify-between items-center border-b border-gray-200 pb-4 mb-4">
                            <span className="text-gray-500 font-medium">Order Number</span>
                            <span className="font-bold text-gray-900">#{orderId}</span>
                        </div>
                        <div className="flex items-start gap-4 text-gray-600 text-sm">
                            <ShoppingBag className="text-blue-500 shrink-0" size={20} />
                            <p>You can track your order status in your account dashboard or via the email confirmation.</p>
                        </div>
                    </div>

                    <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white text-base font-bold rounded-full transition-all duration-300 shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 hover:-translate-y-1 active:scale-95 group"
                    >
                        Continue Shopping
                        <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                    </Link>
                </div>
            </div>
        </main>
    );
};

export default PayPage;