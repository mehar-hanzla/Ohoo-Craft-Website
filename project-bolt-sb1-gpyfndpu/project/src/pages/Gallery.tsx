import React, { useState } from 'react';
import { X, Instagram } from 'lucide-react';

const Gallery: React.FC = () => {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleryImages = [
    {
      src: 'https://images.pexels.com/photos/6964906/pexels-photo-6964906.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Beautiful gift basket',
      category: 'Gift Baskets'
    },
    {
      src: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Handmade jewelry',
      category: 'Jewelry'
    },
    {
      src: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Skincare package',
      category: 'Skincare'
    },
    {
      src: 'https://images.pexels.com/photos/1324803/pexels-photo-1324803.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Custom bouquet',
      category: 'Bouquets'
    },
    {
      src: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Resin art piece',
      category: 'Resin Art'
    },
    {
      src: 'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Custom keychain',
      category: 'Keychains'
    },
    {
      src: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Custom mug',
      category: 'Custom Cups'
    },
    {
      src: 'https://images.pexels.com/photos/5625120/pexels-photo-5625120.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Crafting workspace',
      category: 'Behind the Scenes'
    },
    {
      src: 'https://images.pexels.com/photos/1666073/pexels-photo-1666073.jpeg?auto=compress&cs=tinysrgb&w=800',
      alt: 'Gift basket collection',
      category: 'Gift Baskets'
    }
  ];

  return (
    <div className="min-h-screen py-16 font-body">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl text-[#a47148] mb-6">
            Our Gallery
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Take a peek at some of our favorite creations and see the joy we bring to every handmade piece.
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto mb-16">
          {galleryImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl shadow-lg cursor-pointer card-hover bg-white"
              onClick={() => setSelectedImage(image.src)}
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="font-semibold">{image.category}</p>
                  <p className="text-sm opacity-90">{image.alt}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Instagram CTA */}
        <div className="text-center bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white rounded-3xl p-12 mx-4">
          <h2 className="font-heading text-3xl mb-6">
            See More on Instagram
          </h2>
          <p className="text-lg mb-8 max-w-2xl mx-auto">
            Follow us for daily updates, behind-the-scenes content, and to see our latest creations as they come to life!
          </p>
          <a
            href="https://www.instagram.com/ohoo.__.krafts/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-white text-[#a47148] px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            <Instagram size={20} />
            <span>@ohoo.__.krafts</span>
          </a>
        </div>

        {/* Lightbox */}
        {selectedImage && (
          <div className="fixed inset-0 z-50 lightbox-overlay flex items-center justify-center p-4">
            <div className="relative max-w-4xl max-h-full">
              <img
                src={selectedImage}
                alt="Gallery item"
                className="max-w-full max-h-full object-contain rounded-2xl"
              />
              <button
                onClick={() => setSelectedImage(null)}
                className="absolute top-4 right-4 text-white bg-black/50 rounded-full p-2 hover:bg-black/70 transition-colors duration-200"
              >
                <X size={24} />
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Gallery;