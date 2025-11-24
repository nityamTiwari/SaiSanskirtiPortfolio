import React from 'react';
import { Mail, Phone, MapPin } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-gradient-to-br from-[#561C24] to-[#6D2932] text-[#E8D8C4] py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          <div>
            <h4 className="text-xl font-bold mb-4">Saisanskrithi Gurukul</h4>
            <p className="text-[#C7B7A3] text-sm">
              Education Beyond Boundaries - Empowering minds through wisdom and knowledge.
            </p>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li><a href="#about" className="hover:text-[#C7B7A3] transition">About Us</a></li>
              <li><a href="#courses" className="hover:text-[#C7B7A3] transition">Courses</a></li>
              <li><a href="#blog" className="hover:text-[#C7B7A3] transition">Blog</a></li>
              <li><a href="#" className="hover:text-[#C7B7A3] transition">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Contact Info</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-start">
                <Mail className="mr-2 mt-1" size={16} />
                <span>info@saisanskrithi.edu</span>
              </li>
              <li className="flex items-start">
                <Phone className="mr-2 mt-1" size={16} />
                <span>+91 98765 43210</span>
              </li>
              <li className="flex items-start">
                <MapPin className="mr-2 mt-1" size={16} />
                <span>Ashta, Madhya Pradesh, India</span>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-bold mb-4">Follow Us</h4>
            <div className="flex space-x-4">
              <a 
                href="#" 
                className="w-10 h-10 bg-[#C7B7A3] rounded-full flex items-center justify-center hover:bg-[#E8D8C4] transition text-[#561C24]"
              >
                <span className="text-lg font-bold">f</span>
              </a>
              
              <a 
                href="#" 
                className="w-10 h-10 bg-[#C7B7A3] rounded-full flex items-center justify-center hover:bg-[#E8D8C4] transition text-[#561C24]"
              >
                <span className="text-lg font-bold">in</span>
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-[#C7B7A3] pt-8 text-center text-sm text-[#C7B7A3]">
          <p>&copy; 2024 Saisanskrithi Gurukul. All rights reserved. Education Beyond Boundaries.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;