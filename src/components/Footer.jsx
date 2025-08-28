import {
  FaLinkedin,
  FaInstagram,
  FaFacebook,
  FaPhone,
  FaBuilding,
} from "react-icons/fa";
import { IoMdMail } from "react-icons/io";
import { FaLocationPin } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#1C1E3C] text-white py-10 px-6">
      {/* Footer Bottom */}
      <div className="border-t border-gray-400 mt-10 pt-6 text-center">
        <p className="text-xs text-gray-300">
          Copyright © Rise Leadership Institute. <br /> <br />
          All Right Reserved.
        </p>

        {/* Links */}
        <div className="mt-2 space-x-4">
          <a href="#" className="text-sm hover:underline">
            Privacy & Policy
          </a>
          <a href="#" className="text-sm hover:underline">
            Terms & Conditions of Use
          </a>
        </div>

        {/* Social Icons */}
        <div className="flex justify-center mt-4 space-x-5 text-xl">
          <a href="https://facebook.com" target="_blank" rel="noopener noreferrer">
            <FaFacebook className="hover:text-blue-500 transition-colors" />
          </a>
          <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer">
            <FaLinkedin className="hover:text-blue-400 transition-colors" />
          </a>
          <a href="https://instagram.com" target="_blank" rel="noopener noreferrer">
            <FaInstagram className="hover:text-pink-500 transition-colors" />
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
