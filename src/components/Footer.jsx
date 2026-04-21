import React from 'react';
import { Heart } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-100 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col items-center justify-center space-y-2">
          <p className="text-gray-500 text-sm flex items-center gap-1">
            Built with <Heart size={16} className="text-red-500 fill-red-500" /> using React & Tailwind
          </p>
          <p className="text-gray-400 text-xs">
            © {new Date().getFullYear()} NexusMart. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};                 

export default Footer;
