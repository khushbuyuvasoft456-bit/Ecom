import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { Plus } from 'lucide-react';

const ProductCard = ({ product }) => {
  const { addToCart } = useCart();
  const { id, title, price, image, category } = product;
  // const Navigate = useNavigate()
  const Navigate = useNavigate()


  return (
    <div className="bg-white rounded-2xl p-4 flex flex-col pt-6 border border-gray-100 card-hover group h-full">
      <Link to={`/product/${id}`} className="flex-1 flex flex-col">
        <div className="relative h-48 mb-4 overflow-hidden rounded-xl bg-white flex items-center justify-center">
          <img
            src={image}
            alt={title}
            className="h-full w-auto object-contain mix-blend-multiply group-hover:scale-105 transition-transform duration-500"
            loading="lazy"
          />
        </div>
        <div className="flex flex-col flex-1">
          <span className="text-xs uppercase tracking-wider text-brand-600 font-semibold mb-1">{category}</span>
          <h3 className="text-gray-900 font-medium text-sm line-clamp-2 mb-2 flex-1">{title}</h3>
          <div className="text-xl font-bold text-gray-900">${price.toFixed(2)}</div>
        </div>
      </Link>
      <button
        onClick={(e) => {
          e.preventDefault();
          addToCart(product);
        }}
        className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 border border-blue-600 hover:border-blue-700 font-medium py-2 px-4 rounded-xl transition-all duration-300 active:scale-95"
      >
        <Plus size={18} /> Add to Cart
      </button>
      {/* <Link to="/billing"

        className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 border border-blue-600 hover:border-blue-700 font-medium py-2 px-4 rounded-xl transition-all duration-300 active:scale-95"
      >
        Buy Now
      </Link> */}
      <button onClick={() => Navigate("/billing")}

        className="mt-4 w-full flex items-center justify-center gap-2 bg-blue-600 text-white hover:bg-blue-700 border border-blue-600 hover:border-blue-700 font-medium py-2 px-4 rounded-xl transition-all duration-300 active:scale-95"
      >
        Buy Now
      </button>

    </div>
  );
};

export default ProductCard;
