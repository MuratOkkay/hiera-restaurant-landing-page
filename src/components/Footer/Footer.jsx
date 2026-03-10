import React from "react";
import FooterLogo from "../../assets/logo.png";
import {
  FaInstagram,
  FaFacebook,
  FaLinkedinIn,
  FaLocationArrow,
  FaMobileAlt,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className=" bg-(--my-bg) text-black px-6 py-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
        {/* Logo ve açıklama */}
        <div>
          <div className="flex items-center gap-2 mb-4">
            <img
              src={FooterLogo}
              alt="Logo"
              className="w-20 h-20 object-contain"
            />
            <h1 className="font-bold text-xl">Hiera</h1>
          </div>
          <p className="text-sm text-gray-900 mb-4">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Unde facere
            ab hic accusamus omnis dolor voluptatibus illo, tempore eum tenetur.
          </p>
          <div className="flex items-center text-sm gap-2 mb-2">
            <FaLocationArrow />
            <span>Noida, Uttar Pradesh</span>
          </div>
          <div className="flex items-center text-sm gap-2">
            <FaMobileAlt />
            <span>+91 123456789</span>
          </div>
        </div>

        {/* Link kolonları */}
        {[1, 2, 3].map((_, index) => (
          <div key={index}>
            <h2 className="font-bold mb-4">Important Links</h2>
            <ul className="space-y-2 text-sm text-gray-900">
              <li>
                <a href="#">Home</a>
              </li>
              <li>
                <a href="#">About</a>
              </li>
              <li>
                <a href="#">Services</a>
              </li>
              <li>
                <a href="#">Login</a>
              </li>
            </ul>
          </div>
        ))}
      </div>

      {/* Alt kısım - sosyal medya */}
      <div className="flex justify-between items-center mt-10 border-t pt-6 flex-wrap gap-4">
        <p className="text-sm text-gray-900">
          © 2025 FOODIE. All rights reserved.
        </p>
        <div className="flex gap-4 text-xl text-black">
          <a href="#">
            <FaInstagram className="hover:text-pink-600" />
          </a>
          <a href="#">
            <FaFacebook className="hover:text-blue-600" />
          </a>
          <a href="#">
            <FaLinkedinIn className="hover:text-blue-800" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
