'use client';
import React from 'react';
import { FaFacebook } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaYoutube } from "react-icons/fa";
import { FaXTwitter } from "react-icons/fa6";
import { FaLinkedinIn } from "react-icons/fa";
function Footer() {
  return (
    <footer className="w-full  flex justify-center bg-[#181816] text-white pt-24 pb-8">
      <div className="w-[70%]">
        
        <div className="flex  flex-col md:flex-row md:justify-between gap-12 mb-20">
          
          <div className=" bg-white/30  flex flex-col justify-center">
            <div className= ' grid grid-cols-1 md:grid-cols-2 gap-8 mb-12'>
            <h2 className="text-5xl  font-bold mb-6 leading-tight">
              All-In-One<br />Social Media AI<br />for Online Growth
            </h2>
            <div>
            <p className="mb-8 text-lg max-w-xl">
              Create, schedule, and analyze high-performing content across all social platforms with the power of AI. Say goodbye to multiple tools and endless hours of content creation.
            </p>
            <button className="bg-white text-black px-7 py-3 rounded-lg font-semibold shadow hover:bg-gray-200 transition w-fit">Get Started Free</button>
            </div>
            </div>
          </div>
          
          <div className="flex flex-col gap-6 items-start">
            <div className="bg-white text-black rounded-lg p-6 w-80 mb-2">
              <div className="font-semibold mb-2">Join 4,000,000+ users crafting AI magic</div>
              <button className="bg-black text-white px-4 py-2 rounded-lg font-semibold w-full mt-2">Get Started Free</button>
            </div>
            <div className="flex gap-3 items-center text-sm">
              <span>Follow us on</span>
              <a href="#"><FaFacebook /></a>
              <a href="#"><FaInstagram /></a>
              <a href="#"><FaYoutube /></a>
              <a href="#"><FaXTwitter /></a>
              <a href="#"><FaLinkedinIn /></a>
            </div>
            
          </div>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-sm mb-12">
          <div>
            <div className="font-bold mb-2">Products</div>
            <div className="mb-1">AI Content Creator</div>
            <div className="mb-1">AI Social Media Manager</div>
            <div className="mb-1">AI Video Editor</div>
          </div>
          <div>
            <div className="font-bold mb-2">Solutions</div>
            <div className="mb-1">Industries</div>
            <div className="mb-1">Teams</div>
            <div className="mb-1">Individuals</div>
          </div>
          <div>
            <div className="font-bold mb-2">Resources</div>
            <div className="mb-1">Alternatives to</div>
            <div className="mb-1">Video Templates</div>
            <div className="mb-1">Customer Stories</div>
            <div className="mb-1">Blog</div>
          </div>
          <div>
            <div className="font-bold mb-2">Company</div>
            <div className="mb-1">About</div>
            <div className="mb-1">Careers</div>
            <div className="mb-1">Pricing</div>
            <div className="mb-1">FAQ's</div>
            <div className="mb-1">Affiliate</div>
          </div>
        </div>
        {/* أسفل الفوتر */}
        <div className="flex flex-col md:flex-row justify-between items-center border-t border-gray-700 pt-6 text-xs">
          <div>
            © 2025 quso.ai | Made with <span className="text-red-500">♥</span> from us &amp; IN
          </div>
          <div className="flex gap-6 mt-2 md:mt-0">
            <a href="#" className="hover:underline">Terms of service</a>
            <a href="#" className="hover:underline">Privacy Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;