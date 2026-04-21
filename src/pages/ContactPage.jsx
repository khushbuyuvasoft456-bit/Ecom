import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle } from 'lucide-react';

const ContactPage = () => {
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isSuccess, setIsSuccess] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();

        const firstName = document.getElementById('firstName').value;
        const lastName = document.getElementById('lastName').value;
        const email = document.getElementById('email').value;
        const subject = document.getElementById('subject').value;
        const message = document.getElementById('message').value;

        setIsSubmitting(true);

        try {
            // STEP 1: Replace these variables with your EmailJS credentials
            const SERVICE_ID = "service_qviewgo";
            const TEMPLATE_ID = "template_2lvtenq";
            const PUBLIC_KEY = "6f4dXZyx7gaGJG9Lh";

            if (SERVICE_ID === "YOUR_SERVICE_ID") {
                alert("EmailJS keys missing! Please read the instructions to set up direct email sending.");
                setIsSubmitting(false);
                return;
            }

            // Using EmailJS to directly send the email in background
            const response = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify({
                    service_id: SERVICE_ID,
                    template_id: TEMPLATE_ID,
                    user_id: PUBLIC_KEY,
                    template_params: {
                        to_email: email, // Here the email will directly go to the user's filled email ID
                        to_name: `${firstName} ${lastName}`,
                        subject: subject,
                        message: message
                    }
                })
            });

            if (response.ok) {
                setIsSuccess(true);
                setTimeout(() => setIsSuccess(false), 5000); // reset after 5s
                e.target.reset(); // clear form
            } else {
                alert("Failed to send message. Please verify your EmailJS keys and template.");
            }
        } catch (error) {
            console.error("Error sending email:", error);
            alert("An error occurred while sending the message.");
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <main className="max-w-7xl mx-auto w-full px-4 sm:px-6 lg:px-8 py-12 lg:py-20 animate-fade-in">
            <div className="text-center max-w-3xl mx-auto mb-16">
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">Get in Touch</h1>
                <p className="text-lg text-gray-600">
                    Have a question, feedback, or need assistance? We'd love to hear from you. Fill out the form below or reach out to us directly.
                </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
                {/* Contact Information Cards */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition-shadow">
                        <div className="bg-blue-50 text-blue-600 p-4 rounded-full flex-shrink-0">
                            <Mail size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Email Us</h3>
                            <p className="text-gray-600 mb-2">We typically reply within 24 hours.</p>
                            <a href="mailto:support@myecom.com" className="text-blue-600 font-medium hover:text-blue-700 transition">support@myecom.com</a>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition-shadow">
                        <div className="bg-green-50 text-green-600 p-4 rounded-full flex-shrink-0">
                            <Phone size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Call Us</h3>
                            <p className="text-gray-600 mb-2">Mon-Fri from 8am to 5pm.</p>
                            <a href="tel:+15551234567" className="text-blue-600 font-medium hover:text-blue-700 transition">+1 (555) 123-4567</a>
                        </div>
                    </div>

                    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-100 flex items-start gap-6 hover:shadow-md transition-shadow">
                        <div className="bg-purple-50 text-purple-600 p-4 rounded-full flex-shrink-0">
                            <MapPin size={24} />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold text-gray-900 mb-2">Visit Us</h3>
                            <p className="text-gray-600 mb-2">Come say hello at our office headquarters.</p>
                            <span className="text-gray-800 font-medium">100 E-Commerce Way<br />New York, NY 10001</span>
                        </div>
                    </div>
                </div>

                {/* Contact Form */}
                <div className="lg:col-span-7">
                    <div className="bg-white p-8 md:p-10 rounded-3xl shadow-sm border border-gray-100 h-full">
                        <h2 className="text-2xl font-bold text-gray-900 mb-8">Send us a Message</h2>

                        {isSuccess && (
                            <div className="mb-8 p-4 bg-green-50 rounded-2xl flex items-center gap-3 text-green-800 border border-green-100 animate-fade-in">
                                <CheckCircle className="text-green-500" size={24} />
                                <p className="font-medium">Thank you! Your message has been sent successfully.</p>
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label htmlFor="firstName" className="text-sm font-medium text-gray-700">First Name</label>
                                    <input id="firstName" required type="text" placeholder="John" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/50" />
                                </div>
                                <div className="space-y-2">
                                    <label htmlFor="lastName" className="text-sm font-medium text-gray-700">Last Name</label>
                                    <input id="lastName" required type="text" placeholder="Doe" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/50" />
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="email" className="text-sm font-medium text-gray-700">Email Address</label>
                                <input id="email" required type="email" placeholder="john@example.com" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/50" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="subject" className="text-sm font-medium text-gray-700">Subject</label>
                                <input id="subject" required type="text" placeholder="How can we help you?" className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/50" />
                            </div>

                            <div className="space-y-2">
                                <label htmlFor="message" className="text-sm font-medium text-gray-700">Message</label>
                                <textarea id="message" required rows={5} placeholder="Tell us more about your inquiry..." className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all placeholder:text-gray-400 text-gray-800 bg-gray-50/50 resize-y" />
                            </div>

                            <button
                                type="submit"
                                disabled={isSubmitting}
                                className={`w-full sm:w-auto px-8 py-4 text-base font-bold text-white rounded-full flex items-center justify-center gap-2 group transition-all duration-300 ${isSubmitting
                                    ? "bg-gray-400 cursor-not-allowed"
                                    : "bg-blue-600 hover:bg-blue-700 shadow-lg shadow-blue-200 hover:shadow-xl hover:shadow-blue-300 hover:-translate-y-1 active:scale-95"
                                    }`}
                            >
                                {isSubmitting ? (
                                    <>
                                        <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                        </svg>
                                        Sending...
                                    </>
                                ) : (
                                    <>Send Message <Send size={18} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" /></>
                                )}
                            </button>
                        </form>
                    </div>
                </div>
            </div>
        </main>
    );
};

export default ContactPage; 