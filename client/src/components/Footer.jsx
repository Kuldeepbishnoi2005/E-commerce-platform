import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiLinkedin, FiMail, FiPhone, FiMapPin } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-to-r from-primary-500 to-primary-700 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-xl">E</span>
              </div>
              <span className="text-2xl font-bold text-white">ShopHub</span>
            </div>
            <p className="text-gray-400 mb-4">
              Your one-stop destination for quality products at amazing prices. Shop with confidence!
            </p>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-primary-500 transition">
                <FiFacebook className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <FiTwitter className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <FiInstagram className="w-5 h-5" />
              </a>
              <a href="#" className="hover:text-primary-500 transition">
                <FiLinkedin className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/" className="hover:text-primary-500 transition">Home</Link>
              </li>
              <li>
                <Link to="/products" className="hover:text-primary-500 transition">Products</Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-primary-500 transition">About Us</Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-primary-500 transition">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Customer Service</h3>
            <ul className="space-y-2">
              <li>
                <Link to="/shipping" className="hover:text-primary-500 transition">Shipping Info</Link>
              </li>
              <li>
                <Link to="/returns" className="hover:text-primary-500 transition">Returns</Link>
              </li>
              <li>
                <Link to="/faq" className="hover:text-primary-500 transition">FAQ</Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-primary-500 transition">Privacy Policy</Link>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Contact Us</h3>
            <ul className="space-y-3">
              <li className="flex items-center space-x-3">
                <FiMapPin className="w-5 h-5 text-primary-500" />
                <span>123 Shop Street, NY 10001</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiPhone className="w-5 h-5 text-primary-500" />
                <span>+1 (234) 567-8900</span>
              </li>
              <li className="flex items-center space-x-3">
                <FiMail className="w-5 h-5 text-primary-500" />
                <span>support@shophub.com</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400">
            &copy; {new Date().getFullYear()} ShopHub. All rights reserved. Built with ❤️ by Your Name
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;