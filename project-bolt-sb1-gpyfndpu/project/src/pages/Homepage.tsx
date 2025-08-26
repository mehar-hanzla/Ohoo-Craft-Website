import React from 'react';
import { Link } from 'react-router-dom';
import { Gift, Heart, Palette, Sparkles, ShoppingBag, Coffee } from 'lucide-react';

const Homepage: React.FC = () => {
  const categories = [
    {
      icon: <Gift size={32} />,
      title: 'Gift Baskets',
      description: 'Curated collections for every occasion'
    },
    {
      icon: <Sparkles size={32} />,
      title: 'Jewelry Packages',
      description: 'Beautiful handcrafted jewelry sets'
    },
    {
      icon: <Heart size={32} />,
      title: 'Skincare & Makeup',
      description: 'Pampering kits for self-care lovers'
    },
    {
      icon: <Palette size={32} />,
      title: 'Resin Art',
      description: 'Custom artistic pieces and keepsakes'
    },
    {
      icon: <ShoppingBag size={32} />,
      title: 'Cards & Keychains',
      description: 'Personalized small gifts that matter'
    },
    {
      icon: <Coffee size={32} />,
      title: 'Bouquets & More',
      description: 'Custom bouquets and specialty items'
    }
  ];

  return (
    <div className="font-body">
      {/* Hero Section */}
      <section className="relative min-h-[80vh] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/1666073/pexels-photo-1666073.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1")',
          }}
        >
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="font-heading font-bold text-5xl md:text-7xl mb-6 text-shadow-soft">
            Welcome to OHO KRAFTS
          </h1>
          <p className="text-xl md:text-2xl mb-4 text-shadow-soft">
            where every gift tells a story
          </p>
          <p className="text-lg md:text-xl mb-8 text-shadow-soft">
            Support small and shop handmade ❤️
          </p>
          <a
            href="https://www.instagram.com/ohoo.__.krafts/"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center space-x-3 bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white px-8 py-4 rounded-full font-semibold text-lg hover:shadow-2xl transform hover:scale-105 transition-all duration-300"
          >
            <Heart size={20} />
            <span>Order on Instagram</span>
          </a>
        </div>
      </section>

      {/* Tagline Section */}
      <section className="py-16 text-center bg-white/80 paper-texture">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl text-[#a47148] mb-4 gradient-text">
            "Handmade gifts for every heartfelt moment"
          </h2>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-20 bg-gradient-to-b from-[#f5f5dc] to-white">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-4xl md:text-5xl text-center text-[#a47148] mb-16">
            Our Creations
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {categories.map((category, index) => (
              <div
                key={index}
                className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-all duration-300 card-hover border border-[#e8c9c7]/20"
              >
                <div className="text-[#e8c9c7] mb-6 flex justify-center">
                  {category.icon}
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#a47148] mb-3 text-center">
                  {category.title}
                </h3>
                <p className="text-gray-600 text-center mb-6">
                  {category.description}
                </p>
                <div className="text-center">
                  <Link
                    to="/products"
                    className="inline-block text-[#a47148] font-medium hover:text-[#e8c9c7] transition-colors duration-200"
                  >
                    View Collection →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Small Business Message */}
      <section className="py-16 bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="font-heading text-3xl md:text-4xl mb-6">
            Support Small Business ❤️
          </h2>
          <p className="text-lg md:text-xl mb-8 max-w-2xl mx-auto">
            Guys, follow and support — it's my small business &lt;3
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a
              href="https://www.instagram.com/ohoo.__.krafts/"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white text-[#a47148] px-8 py-3 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
            >
              Follow on Instagram
            </a>
            <a
              href="https://www.tiktok.com/@oho.krafts"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-white/20 text-white px-8 py-3 rounded-full font-semibold hover:bg-white/30 transition-all duration-300"
            >
              TikTok @oho.krafts
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Homepage;