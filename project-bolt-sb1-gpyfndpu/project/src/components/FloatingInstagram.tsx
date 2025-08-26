import React from 'react';
import { Instagram } from 'lucide-react';

const FloatingInstagram: React.FC = () => {
  return (
    <a
      href="https://www.instagram.com/ohoo.__.krafts/"
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-gradient-to-br from-pink-500 to-purple-600 text-white p-4 rounded-full shadow-2xl hover:shadow-3xl transform hover:scale-110 transition-all duration-300 float-animation"
      aria-label="Order via Instagram"
    >
      <Instagram size={24} />
    </a>
  );
};

export default FloatingInstagram;