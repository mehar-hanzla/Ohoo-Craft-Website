import React from 'react';

const Products: React.FC = () => {
  const productCategories = [
    {
      title: 'Gift Baskets',
      description: 'Curated gift baskets filled with love and thoughtful items for any occasion.',
      image: 'https://images.pexels.com/photos/6964906/pexels-photo-6964906.jpeg?auto=compress&cs=tinysrgb&w=800',
      items: ['Birthday baskets', 'Anniversary collections', 'Get well soon packages', 'Welcome baby gifts']
    },
    {
      title: 'Jewelry Packages',
      description: 'Beautiful handcrafted jewelry sets that make perfect gifts for loved ones.',
      image: 'https://images.pexels.com/photos/1927259/pexels-photo-1927259.jpeg?auto=compress&cs=tinysrgb&w=800',
      items: ['Necklace sets', 'Bracelet collections', 'Earring packages', 'Custom jewelry']
    },
    {
      title: 'Skincare & Makeup Kits',
      description: 'Luxurious pampering packages for those who deserve some self-care.',
      image: 'https://images.pexels.com/photos/3685530/pexels-photo-3685530.jpeg?auto=compress&cs=tinysrgb&w=800',
      items: ['Skincare essentials', 'Makeup bundles', 'Bath & body sets', 'Self-care packages']
    },
    {
      title: 'Custom Cups & Glasses',
      description: 'Personalized drinkware perfect for daily use or special occasions.',
      image: 'https://images.pexels.com/photos/1251175/pexels-photo-1251175.jpeg?auto=compress&cs=tinysrgb&w=800',
      items: ['Coffee mugs', 'Tea cups', 'Water bottles', 'Wine glasses']
    },
    {
      title: 'Keychains & Cards',
      description: 'Small but meaningful gifts that carry big messages of love.',
      image: 'https://images.pexels.com/photos/6044266/pexels-photo-6044266.jpeg?auto=compress&cs=tinysrgb&w=800',
      items: ['Custom keychains', 'Greeting cards', 'Photo keychains', 'Mini gift cards']
    },
    {
      title: 'Custom Bouquets',
      description: 'Beautiful flower arrangements and custom bouquets for every celebration.',
      image: 'https://images.pexels.com/photos/1324803/pexels-photo-1324803.jpeg?auto=compress&cs=tinysrgb&w=800',
      items: ['Fresh flower bouquets', 'Dried flower arrangements', 'Paper flowers', 'Mixed media bouquets']
    },
    {
      title: 'Resin Art',
      description: 'Unique artistic pieces and keepsakes made with beautiful resin work.',
      image: 'https://images.pexels.com/photos/3778603/pexels-photo-3778603.jpeg?auto=compress&cs=tinysrgb&w=800',
      items: ['Resin coasters', 'Art pieces', 'Bookmarks', 'Decorative items']
    }
  ];

  return (
    <div className="min-h-screen py-16 font-body">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl text-[#a47148] mb-6">
            Our Handmade Creations
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Every piece is crafted with love and attention to detail. Browse our collections and find the perfect gift for your special someone.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 max-w-7xl mx-auto">
          {productCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-3xl shadow-lg overflow-hidden card-hover border border-[#e8c9c7]/20"
            >
              <div className="h-64 overflow-hidden">
                <img
                  src={category.image}
                  alt={category.title}
                  className="w-full h-full object-cover hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-8">
                <h3 className="font-heading text-2xl font-semibold text-[#a47148] mb-4">
                  {category.title}
                </h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                  {category.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="font-semibold text-[#a47148] mb-3">What we offer:</h4>
                  <ul className="space-y-2">
                    {category.items.map((item, itemIndex) => (
                      <li key={itemIndex} className="flex items-center text-gray-600">
                        <span className="w-2 h-2 bg-[#e8c9c7] rounded-full mr-3"></span>
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href="https://www.instagram.com/ohoo.__.krafts/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center w-full bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white py-3 px-6 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  Order on Instagram
                </a>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-16 bg-white/80 paper-texture rounded-3xl p-12 mx-4">
          <h2 className="font-heading text-3xl text-[#a47148] mb-6">
            Can't Find What You're Looking For?
          </h2>
          <p className="text-lg text-gray-700 mb-8 max-w-2xl mx-auto">
            We love creating custom pieces! Send us a message with your ideas and we'll work together to create something special just for you.
          </p>
          <a
            href="https://www.instagram.com/ohoo.__.krafts/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Message Us for Custom Orders
          </a>
        </div>
      </div>
    </div>
  );
};

export default Products;