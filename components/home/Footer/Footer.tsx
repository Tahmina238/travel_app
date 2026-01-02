import Link from "next/link";
import React from "react";
import {
  FaDribbble,
  FaFacebook,
  FaInstagram,
  FaTwitter,
} from "react-icons/fa6";

const Footer = () => {
  return (
    <div className="pt-10 pb-20 ">
      <div
        className="w-[80%] mx-auto  items-start  grid grid-cols-1 sm:grid-cols-2 
      md:grid-cols-2 lg:grid-cols-4 gap-10"
      >
        {/* first column */}
        <div className="space-y-5">
          <h1 className=" text-lg font-bold">Company</h1>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            About us
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Careers
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Blog
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Gift Card
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Magazine
          </p>
        </div>
        {/* 2nd part */}
        <div className="space-y-5">
          <h1 className=" text-lg font-bold">Support</h1>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Contact
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Legal Notice
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Privacy Noticehover:bg-blue-100
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Terms and Condition
          </p>

          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Sitemap
          </p>
        </div>
        {/* 3rd part */}
        <div className="space-y-5">
          <h1 className=" text-lg font-bold">Other Services</h1>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Car hire
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Activity Finder
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Tour List
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Flight Finder
          </p>
          <p className="text-gray-800 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Travel Agents
          </p>
        </div>

        {/* contant part */}
        <div className="space-y-5">
          <h1 className=" text-lg font-bold">Contact Us</h1>
          <p className="text-gray-600 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Our Mobile number <br />
            <span className="font-bold">01234567</span>
          </p>
          <p className="text-gray-500 text-sm font-medium cursor-pointer hover:bg-blue-100">
            Our Email Address <br />
            <span className="font-bold"> ticket.com@gmail.com</span>
          </p>
        </div>
      </div>
      {/* bottom section */}

      <div
        className="mt-8 w-[80%] mx-autp  border-t flex flex-col md:flex-row items-center justify-center
      text-gray-600 text-sm"
      >
        <p className="text-center md:text-left">
          Copywright @ 2024 WebDev.All rights reserved.
        </p>
        <div className="flex items-center space-x-6 mt-4 md:mt-0">
          <span></span>
          <Link href="#" className="text-gray-500 hover:text-gray-800">
            <FaTwitter />
          </Link>
          <Link href="#" className="text-gray-500 hover:text-gray-800">
            <FaFacebook />
          </Link>
          <Link href="#" className="text-gray-500 hover:text-gray-800">
            <FaInstagram />
          </Link>
          <Link href="#" className="text-gray-500 hover:text-gray-800">
            <FaDribbble />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Footer;
