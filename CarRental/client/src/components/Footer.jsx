import React from 'react';
import { assets } from '../assets/assets';

const Footer = () => {
  return (
    <div className="px-6 md:px-16 lg:px-24 xl:px-32 mt-60 text-sm text-gray-500">

      <div className="flex flex-wrap justify-between items-start gap-8 pb-6 border-b border-borderColor">

        <div>
          <img src={assets.logo} alt="logo" className="h-8 md:h-9" />
          <p className="max-w-sm mt-3">
            CarRental is your go-to platform for renting luxury cars
            worldwide. Experience the thrill of driving premium vehicles
            with ease and confidence.
          </p>

          <div className="flex items-center gap-3 mt-6">
            <a href="#"><img src={assets.facebook_logo} className="w-5 h-5" alt="facebook" /></a>
            <a href="#"><img src={assets.instagram_logo} className="w-5 h-5" alt="instagram" /></a>
            <a href="#"><img src={assets.twitter_logo} className="w-5 h-5" alt="twitter" /></a>
            <a href="#"><img src={assets.gmail_logo} className="w-5 h-5" alt="gmail" /></a>
          </div>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800">Quick Links</h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li><a href="#">Home</a></li>
            <li><a href="#">Browse Cars</a></li>
            <li><a href="#">List Your Car</a></li>
            <li><a href="#">About Us</a></li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800">Resources</h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li><a href="#">Help Center</a></li>
            <li><a href="#">Terms of Services</a></li>
            <li><a href="#">Privacy Policy</a></li>
            <li><a href="#">Insurance</a></li>
          </ul>
        </div>

        <div>
          <h2 className="text-base font-medium text-gray-800">Contact</h2>
          <ul className="mt-3 flex flex-col gap-1.5">
            <li>1234 Luxury Drive</li>
            <li>Kathmandu, Nepal</li>
            <li>+977 2345678</li>
            <li>info@carrental.com</li>
          </ul>
        </div>

      </div>

      <div className="flex flex-col md:flex-row gap-2 items-center justify-between py-5">
        <p>© {new Date().getFullYear()} CarRental. All rights reserved.</p>
        <ul className="flex items-center gap-4">
          <li><a href="#">Privacy</a></li>
          <li> | </li>
          <li><a href="#">Terms</a></li>
          <li> | </li>
          <li><a href="#">Cookies</a></li>
        </ul>
      </div>

    </div>
  );
};

export default Footer;
