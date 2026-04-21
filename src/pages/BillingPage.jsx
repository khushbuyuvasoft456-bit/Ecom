import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { CreditCard, ArrowLeft, ShieldCheck, CheckCircle, Package } from 'lucide-react';

const BillingPage = () => {
    const { cartItems, cartTotal, clearCart } = useCart();
    const navigate = useNavigate();
    const [isProcessing, setIsProcessing] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const SHIPPING_COST = 5.99;
    const TAX_RATE = 0.08;
    const tax = cartTotal * TAX_RATE;
    const total = cartTotal > 0 ? cartTotal + tax + SHIPPING_COST : 0;

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsProcessing(true);
        
        // Get form values
        const emailInput = e.target.querySelector('input[type="email"]');
        const email = emailInput ? emailInput.value : "";
        const nameInput = e.target.querySelector('input[placeholder="John Doe"]');
        const name = nameInput ? nameInput.value : "Customer";

        const orderId = Math.floor(100000 + Math.random() * 900000);

        try {
            const SERVICE_ID = "service_qviewgo";
            const TEMPLATE_ID = "template_2lvtenq"; 
            const PUBLIC_KEY = "6f4dXZyx7gaGJG9Lh";

            if (SERVICE_ID !== "YOUR_SERVICE_ID") {
                await fetch("https://api.emailjs.com/api/v1.0/email/send", {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({
                        service_id: SERVICE_ID,
                        template_id: TEMPLATE_ID,
                        user_id: PUBLIC_KEY,
                        template_params: {
                            to_email: email,
                            to_name: name,
                            subject: `Order Confirmation #${orderId} - Thank you for your purchase!`,
                            message: `Your order #${orderId} totaling $${total.toFixed(2)} has been successfully placed. We are processing it and will ship it soon.\n\nItems ordered: ${cartItems.length}\nTotal Amount: $${total.toFixed(2)}\n\nThank you for shopping with us!`
                        }
                    })
                });
            }
        } catch (error) {
            console.error("Error sending confirmation email:", error);
        }

        setIsProcessing(false);
        if (clearCart) clearCart();
        navigate('/pay', { state: { orderId } });
    };

    return (
        <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 animate-fade-in">
            <Link to="/cart" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-blue-600 mb-8 group transition-colors">
                <ArrowLeft size={16} className="mr-2 group-hover:-translate-x-1 transition-transform" /> Back to Cart
            </Link>

            <h1 className="text-3xl font-bold text-gray-900 mb-8">Checkout</h1>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Forms Section */}
                <div className="lg:col-span-7 xl:col-span-8 space-y-8">
                    <form id="checkout-form" onSubmit={handleSubmit} className="space-y-8">

                        {/* Contact Info */}
                        <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span className="bg-blue-50 text-blue-600 p-2 rounded-lg"><CheckCircle size={20} /></span>
                                Contact Information
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Email Address</label>
                                    <input required type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Phone</label>
                                    <input required type="tel" placeholder="(555) 123-4567" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                            </div>
                        </section>

                        {/* Shipping Address */}
                        <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                                <span className="bg-blue-50 text-blue-600 p-2 rounded-lg"><Package size={20} /></span>
                                Shipping Address
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1 sm:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Full Name</label>
                                    <input required type="text" placeholder="John Doe" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                                <div className="space-y-1 sm:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Street Address</label>
                                    <input required type="text" placeholder="123 Main St" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">City</label>
                                    <input required type="text" placeholder="New York" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">ZIP / Postal Code</label>
                                    <input required type="text" placeholder="10001" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                            </div>
                        </section>

                        {/* Payment Info */}
                        <section className="bg-white p-6 sm:p-8 rounded-3xl shadow-sm border border-gray-100">
                            <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center justify-between">
                                <span className="flex items-center gap-2">
                                    <span className="bg-blue-50 text-blue-600 p-2 rounded-lg"><CreditCard size={20} /></span>
                                    Payment Method
                                </span>
                                <span className="flex text-gray-400 gap-1">
                                    <CreditCard size={24} />
                                </span>
                            </h2>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="space-y-1 sm:col-span-2">
                                    <label className="text-sm font-medium text-gray-700">Card Number</label>
                                    <input required type="text" placeholder="0000 0000 0000 0000" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 font-mono tracking-widest" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">Expiration Date (MM/YY)</label>
                                    <input required type="text" placeholder="MM/YY" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-sm font-medium text-gray-700">CVC</label>
                                    <input required type="text" placeholder="123" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800" />
                                </div>
                            </div>
                        </section>
                    </form>
                </div>

                {/* Order Summary Side Panel */}
                <div className="lg:col-span-5 xl:col-span-4">
                    <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-sm border border-gray-100 sticky top-24">
                        <h2 className="text-xl font-bold text-gray-900 mb-6">Order Summary</h2>

                        {/* Items List */}
                        <div className="space-y-4 mb-6 max-h-[40vh] overflow-y-auto pr-2">
                            {cartItems.map((item) => (
                                <div key={item.id} className="flex items-center gap-4">
                                    <div className="w-16 h-16 bg-white rounded-lg p-2 flex-shrink-0 flex items-center justify-center mix-blend-multiply border border-gray-100">
                                        <img src={item.image} alt={item.title} className="max-h-full max-w-full object-contain" />
                                    </div>
                                    <div className="flex-1 min-w-0">
                                        <h3 className="text-sm font-medium text-gray-900 truncate">{item.title}</h3>
                                        <p className="text-sm text-gray-500">Qty: {item.quantity}</p>
                                    </div>
                                    <div className="text-sm font-bold text-gray-900">
                                        ${(item.price * item.quantity).toFixed(2)}
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="space-y-3 mb-6">
                            <div className="flex justify-between text-gray-600 text-sm">
                                <span>Subtotal</span>
                                <span className="font-medium text-gray-900">${cartTotal.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 text-sm">
                                <span>Shipping estimate</span>
                                <span className="font-medium text-gray-900">${SHIPPING_COST.toFixed(2)}</span>
                            </div>
                            <div className="flex justify-between text-gray-600 text-sm">
                                <span>Tax estimate</span>
                                <span className="font-medium text-gray-900">${tax.toFixed(2)}</span>
                            </div>

                            <div className="border-t border-gray-100 pt-4 mt-4 flex justify-between items-center">
                                <span className="text-base font-bold text-gray-900">Total</span>
                                <span className="text-2xl font-bold text-blue-600">${total.toFixed(2)}</span>
                            </div>
                        </div>

                        <button
                            type="submit"
                            form="checkout-form"
                            disabled={isProcessing || cartItems.length === 0}
                            className={`w-full py-4 text-lg font-bold text-white rounded-full flex items-center justify-center gap-2 group transition-all duration-300 ${isProcessing || cartItems.length === 0
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-700 hover:to-blue-600 shadow-xl shadow-blue-100/50 hover:shadow-2xl hover:shadow-blue-200/50 hover:-translate-y-1 active:scale-[0.98]"
                                }`}
                        >
                            {isProcessing ? (
                                <span className="flex items-center gap-2">
                                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                        <path className="opacity-75 " fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                    </svg>
                                    Processing...
                                </span>
                            ) : (
                                <>Pay ${total.toFixed(2)} <ShieldCheck size={20} /></>
                            )}
                        </button>

                        <div className="mt-4 flex items-center justify-center gap-2 text-xs text-gray-500">
                            <ShieldCheck size={14} className="text-green-500" />
                            Secure encrypted checkout
                        </div>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default BillingPage;