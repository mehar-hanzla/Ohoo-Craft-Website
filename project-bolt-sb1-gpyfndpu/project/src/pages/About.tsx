import React from 'react';
import { Heart, Star, Award, Users } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="min-h-screen py-16 font-body">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl text-[#a47148] mb-6">
            About OHO KRAFTS
          </h1>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto">
            A story of passion, creativity, and handmade love
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          {/* Main Story Section */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
            <div className="space-y-6">
              <h2 className="font-heading text-3xl text-[#a47148] mb-6">
                Our Story
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                We create customized gifts which include: gift baskets, jewelry packages, makeup/skincare packages, resin artwork, custom handmade items, cards, custom coffee glasses & tea cups, keychains, custom bouquets & much more.
              </p>
              <p className="text-lg text-gray-700 leading-relaxed">
                Every piece we create tells a unique story and carries the warmth of handmade craftsmanship. At OHO KRAFTS, we believe that the best gifts come from the heart, and that's exactly what we put into every single creation.
              </p>
              <div className="bg-gradient-to-r from-[#e8c9c7] to-[#a47148] p-6 rounded-2xl text-white">
                <p className="text-lg font-medium text-center">
                  "Every gift we make is infused with love, care, and the personal touch that only handmade items can provide."
                </p>
                <p className="text-center mt-3 font-semibold">- Areeza</p>
              </div>
            </div>
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5625120/pexels-photo-5625120.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Handmade crafts workspace"
                className="rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-lg">
                <div className="flex items-center space-x-2">
                  <Heart className="text-[#e8c9c7]" size={20} />
                  <span className="font-semibold text-[#a47148]">Made with Love</span>
                </div>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="mb-20">
            <h2 className="font-heading text-3xl text-[#a47148] text-center mb-12">
              Why Choose Handmade?
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg card-hover border border-[#e8c9c7]/20">
                <div className="w-16 h-16 bg-gradient-to-br from-[#e8c9c7] to-[#a47148] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Heart className="text-white" size={24} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#a47148] mb-4">
                  Made with Love
                </h3>
                <p className="text-gray-600">
                  Every item is crafted by hand with attention to detail and care that mass-produced items simply can't match.
                </p>
              </div>
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg card-hover border border-[#e8c9c7]/20">
                <div className="w-16 h-16 bg-gradient-to-br from-[#e8c9c7] to-[#a47148] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Star className="text-white" size={24} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#a47148] mb-4">
                  Unique & Personal
                </h3>
                <p className="text-gray-600">
                  Each piece is one-of-a-kind, customizable, and created specifically for your special moment or loved one.
                </p>
              </div>
              <div className="text-center p-8 bg-white rounded-2xl shadow-lg card-hover border border-[#e8c9c7]/20">
                <div className="w-16 h-16 bg-gradient-to-br from-[#e8c9c7] to-[#a47148] rounded-full flex items-center justify-center mx-auto mb-6">
                  <Users className="text-white" size={24} />
                </div>
                <h3 className="font-heading text-xl font-semibold text-[#a47148] mb-4">
                  Supporting Small
                </h3>
                <p className="text-gray-600">
                  By choosing us, you're supporting a small business and helping dreams come true, one handmade gift at a time.
                </p>
              </div>
            </div>
          </div>

          {/* Behind the Scenes */}
          <div className="bg-white/80 paper-texture rounded-3xl p-12 text-center">
            <h2 className="font-heading text-3xl text-[#a47148] mb-8">
              Behind the Scenes
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/5625081/pexels-photo-5625081.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Crafting process"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                <h4 className="font-heading text-lg font-semibold text-[#a47148]">Crafting Process</h4>
                <p className="text-gray-600 text-sm">Every step is done with care and precision</p>
              </div>
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/6195125/pexels-photo-6195125.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Gift wrapping"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                <h4 className="font-heading text-lg font-semibold text-[#a47148]">Gift Wrapping</h4>
                <p className="text-gray-600 text-sm">Beautiful presentation for every gift</p>
              </div>
              <div className="space-y-4">
                <img
                  src="https://images.pexels.com/photos/5625118/pexels-photo-5625118.jpeg?auto=compress&cs=tinysrgb&w=600"
                  alt="Our workspace"
                  className="w-full h-48 object-cover rounded-2xl"
                />
                <h4 className="font-heading text-lg font-semibold text-[#a47148]">Our Workspace</h4>
                <p className="text-gray-600 text-sm">Where the magic happens daily</p>
              </div>
            </div>
            <p className="text-lg text-gray-700 max-w-2xl mx-auto">
              From our small workspace to your hands, every creation goes through a journey of love, creativity, and dedication. Thank you for being part of our story!
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;