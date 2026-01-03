import React from "react";
import { IoMail, IoCall } from "react-icons/io5";
import { FaLocationDot } from "react-icons/fa6";
import { IoMdTime } from "react-icons/io";
import {
  FaFacebookSquare,
  FaLinkedin,
  FaTelegram,
} from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";

export default function Contact() {
  return (
    <div className="bg-gray-100 min-h-screen pt-8">
      <h1 className="text-4xl font-bold text-center text-blue-700 pt-20">
        Contact
      </h1>

      {/* MAIN WRAPPER */}
      <div className="flex flex-col md:flex-row justify-around items-start p-8 gap-10">
        
        {/* LEFT INFO */}
        <div className="space-y-3">
          <div className="flex items-center gap-2">
            <IoMail className="h-7 w-7 text-blue-700" />
            <p>amine@example.com</p>
          </div>

          <div className="flex items-center gap-2">
            <IoCall className="h-7 w-7 text-blue-700" />
            <p>+213 00 11 22 33 44</p>
          </div>

          <div className="flex items-center gap-2">
            <FaLocationDot className="h-7 w-7 text-blue-700" />
            <p>Algerie, Boumerdès</p>
          </div>

          <div className="flex items-center gap-2">
            <IoMdTime className="h-7 w-7 text-blue-700" />
            <p>Mon–Fri, 9AM–6PM</p>
          </div>

          {/* SOCIAL ICONS */}
          <div className="flex space-x-4 pt-3">
            <FaFacebookSquare className="text-2xl hover:scale-110 duration-200 text-blue-700" />
            <FaLinkedin className="text-2xl hover:scale-110 duration-200 text-blue-700" />
            <IoLogoYoutube className="text-2xl hover:scale-110 duration-200 text-blue-700" />
            <FaTelegram className="text-2xl hover:scale-110 duration-200 text-blue-700" />
          </div>
        </div>

        {/* RIGHT FORM */}
        <form className="flex flex-col gap-5 w-full max-w-md">
          <input
            type="text"
            placeholder="Your Name"
            className="border-2 border-blue-700 rounded-md h-10 px-3 focus:outline-none focus:border-red-600"
          />

          <input
            type="email"
            placeholder="Your Email"
            className="border-2 border-blue-700 rounded-md h-10 px-3 focus:outline-none focus:border-red-600"
          />

          <textarea
            placeholder="Your Message"
            rows="4"
            className="border-2 border-blue-700 rounded-md px-3 py-2 focus:outline-none focus:border-red-600"
          />

          <button
            className="bg-blue-700 h-10 font-bold text-white rounded-md w-40 hover:bg-blue-600 hover:shadow-lg transform hover:-translate-y-1 transition-all duration-300"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
