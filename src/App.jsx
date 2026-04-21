import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import ProductDetailPage from './pages/ProductDetailPage';
import CartPage from './pages/CartPage';
import BillingPage from './pages/BillingPage';
import ContactPage from './pages/ContactPage';
import PayPage from './pages/PayPage';

function App() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-50 selection:bg-brand-200 selection:text-brand-900">
      <Navbar />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/product/:id" element={<ProductDetailPage />} />
        <Route path="/cart" element={<CartPage />} />
        <Route path="/billing" element={<BillingPage />} />
        <Route path="/contact" element={<ContactPage />} />
        <Route path="/pay" element={<PayPage />} />
      </Routes>
      <Footer />
    </div>
  );
}

export default App;
