import React from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Phone, Mail, MessageCircle, MapPin, Facebook, Instagram, Twitter } from 'lucide-react';
import { getWhatsappLink } from '@/config/whatsapp'; // ✅ Centralized WhatsApp helper

const Footer: React.FC = () => {
  // ✅ Create WhatsApp link with default message
  const whatsappLink = getWhatsappLink('Hello Sunrise Biotech, I have a query');

  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Leaf className="h-8 w-8 text-primary-bright" />
              <span className="text-xl font-bold">Sunrise Biotech</span>
            </div>
            <p className="text-primary-foreground/80 text-sm leading-relaxed">
              Your trusted partner for premium natural health products. We specialize in organic spirulina and moringa products to enhance your wellness journey.
            </p>
            <div className="flex space-x-4">
              <Facebook className="h-5 w-5 text-primary-foreground/60 hover:text-primary-bright cursor-pointer transition-colors" />
              <Instagram className="h-5 w-5 text-primary-foreground/60 hover:text-primary-bright cursor-pointer transition-colors" />
              <Twitter className="h-5 w-5 text-primary-foreground/60 hover:text-primary-bright cursor-pointer transition-colors" />
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="text-primary-foreground/80 hover:text-primary-bright transition-colors text-sm">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/products" className="text-primary-foreground/80 hover:text-primary-bright transition-colors text-sm">
                  Our Products
                </Link>
              </li>
              <li>
                <Link to="/about" className="text-primary-foreground/80 hover:text-primary-bright transition-colors text-sm">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/contact" className="text-primary-foreground/80 hover:text-primary-bright transition-colors text-sm">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Product Categories */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Products</h3>
            <ul className="space-y-2">
              <li className="text-primary-foreground/80 text-sm">Spirulina Powder</li>
              <li className="text-primary-foreground/80 text-sm">Spirulina Tablets</li>
              <li className="text-primary-foreground/80 text-sm">Spirulina Culture</li>
              <li className="text-primary-foreground/80 text-sm">Moringa Powder</li>
              <li className="text-primary-foreground/80 text-sm">Moringa Leaves</li>
              <li className="text-primary-foreground/80 text-sm">Moringa Tablets</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="space-y-4">
            <h3 className="text-lg font-semibold">Get in Touch</h3>
            <div className="space-y-3">
              <div className="flex items-start space-x-3">
                <MapPin className="h-5 w-5 text-primary-bright mt-0.5" />
                <p className="text-primary-foreground/80 text-sm">
                  2385B, Near Panjarapole, HARIJ,<br />
                  Patan, Gujarat, India - 384240
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-bright" />
                {/* ✅ Unified phone number */}
                <p className="text-primary-foreground/80 text-sm">+91 9737204425</p>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-bright" />
                <p className="text-primary-foreground/80 text-sm">patelajay63610@gmail.com</p>
              </div>
              <a 
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 bg-primary-bright hover:bg-primary-medium transition-colors px-4 py-2 rounded-lg mt-4"
              >
                <MessageCircle className="h-5 w-5" />
                <span className="text-sm font-medium">Chat on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-primary-light mt-8 pt-6 text-center">
          <p className="text-primary-foreground/60 text-sm">
            © 2024 Sunrise Biotech. All rights reserved. | Crafted with care for your wellness.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
