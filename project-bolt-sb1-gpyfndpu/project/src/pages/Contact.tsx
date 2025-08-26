import React, { useState } from 'react';
import { Instagram, Heart, MessageCircle, Mail } from 'lucide-react';

const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // For now, we'll just show an alert and redirect to Instagram
    alert('Thank you for your message! Please visit our Instagram to place your order.');
    window.open('https://www.instagram.com/ohoo.__.krafts/', '_blank');
  };

  return (
    <div className="min-h-screen py-16 font-body">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h1 className="font-heading text-4xl md:text-5xl text-[#a47148] mb-6">
            We'd Love to Hear From You!
          </h1>
          <p className="text-lg text-gray-700 max-w-3xl mx-auto">
            Ready to create something special? Get in touch with us and let's make your vision come to life.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Information */}
            <div className="space-y-8">
              <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#e8c9c7]/20">
                <h2 className="font-heading text-2xl text-[#a47148] mb-6">
                  Get In Touch
                </h2>
                
                <div className="space-y-6">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#e8c9c7] to-[#a47148] rounded-full flex items-center justify-center">
                      <Instagram className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#a47148]">Instagram (Primary)</h3>
                      <p className="text-gray-600">@ohoo.__.krafts</p>
                      <a
                        href="https://www.instagram.com/ohoo.__.krafts/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#e8c9c7] hover:text-[#a47148] font-medium"
                      >
                        Send us a DM →
                      </a>
                    </div>
                  </div>

                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#e8c9c7] to-[#a47148] rounded-full flex items-center justify-center">
                      <Heart className="text-white" size={20} />
                    </div>
                    <div>
                      <h3 className="font-semibold text-[#a47148]">TikTok</h3>
                      <p className="text-gray-600">@oho.krafts</p>
                      <a
                        href="https://www.tiktok.com/@oho.krafts"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#e8c9c7] hover:text-[#a47148] font-medium"
                      >
                        Follow us →
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Quick Order Button */}
              <div className="bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white rounded-3xl p-8 text-center">
                <h3 className="font-heading text-2xl mb-4">Ready to Order?</h3>
                <p className="mb-6">
                  The fastest way to place your order is through our Instagram DM!
                </p>
                <a
                  href="https://www.instagram.com/ohoo.__.krafts/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-3 bg-white text-[#a47148] px-8 py-4 rounded-full font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300"
                >
                  <MessageCircle size={20} />
                  <span>Message Us on Instagram</span>
                </a>
              </div>

              {/* Business Hours */}
              <div className="bg-white/80 paper-texture rounded-3xl p-8">
                <h3 className="font-heading text-xl text-[#a47148] mb-4">
                  Response Times
                </h3>
                <div className="space-y-2 text-gray-700">
                  <p>📱 Instagram DMs: Usually within 2-4 hours</p>
                  <p>💌 Contact Form: Within 24 hours</p>
                  <p>🎨 Custom Orders: 3-7 business days</p>
                  <p>📦 Standard Orders: 1-3 business days</p>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-white rounded-3xl p-8 shadow-lg border border-[#e8c9c7]/20">
              <h2 className="font-heading text-2xl text-[#a47148] mb-6">
                Send Us a Message
              </h2>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#e8c9c7] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e8c9c7] focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-[#e8c9c7] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e8c9c7] focus:border-transparent transition-all duration-200"
                    required
                  />
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Your Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    rows={6}
                    className="w-full px-4 py-3 border border-[#e8c9c7] rounded-2xl focus:outline-none focus:ring-2 focus:ring-[#e8c9c7] focus:border-transparent transition-all duration-200 resize-none"
                    placeholder="Tell us about what you'd like to order or any questions you have..."
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-[#e8c9c7] to-[#a47148] text-white py-4 px-6 rounded-2xl font-semibold hover:shadow-lg transform hover:scale-105 transition-all duration-300 flex items-center justify-center space-x-2"
                >
                  <Mail size={20} />
                  <span>Send Message</span>
                </button>
              </form>

              <div className="mt-6 p-4 bg-[#f5f5dc] rounded-2xl">
                <p className="text-sm text-gray-600 text-center">
                  💡 <strong>Tip:</strong> For the fastest response and to place orders, we recommend messaging us directly on Instagram!
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;