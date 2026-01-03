import React from "react";
import { FaFacebookSquare } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { IoLogoYoutube } from "react-icons/io";
import { FaTelegram } from "react-icons/fa";

import { SiMongodb } from "react-icons/si";
import { SiExpress } from "react-icons/si";
import { FaNodeJs } from "react-icons/fa";
import { FaReact } from "react-icons/fa6";

import { ReactTyped } from "react-typed";
import imgportfolio from '../assets/imgportfolio.jpg'

export default function Home() {
  return (
    <>
      <div className="max-w-screen-2xl container mx-auto px-4 md:px-20 my-38">
        <div className="flex flex-col md:flex-row pt-10">
          <div className="md:w-1/2  md:mt-24 space-y-2 mt-10 order-2 md:order-1">
            <span className="text-xl">Welcome In My Feed</span>
            <div className="flex space-x-1 text-2xl md:text-4xl">
              <h1>Hello, I'm a</h1>
              {/* <span className="text-blue-700 font-bold">Developer</span> */}
              <ReactTyped
                className="text-blue-700 font-bold"
                strings={["Developer", "Programmer", "Coder"]}
                typeSpeed={40}
                backSpeed={50}
                loop={true}

              />
            </div>
            <br />
            <p className="text-sm md:text-md text-justify">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut
              enim ad minim veniam, quis nostrud exercitation ullamco laboris
              nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in
              reprehenderit in voluptate velit esse cillum dolore eu fugiat
              nulla pariatur.
            </p>
            <br />
            {/* social media icons */}
            <div className="flex justify-between items-center flex-col lg:flex-row space-y-6 md:space-y-0">
              <div className="space-y-2">
                <h1 className="font-bold text-center">Available on</h1>
                <ul className="flex space-x-5">
                  <li>
                    <a href="https://www.facebook.com" target="_blanck">
                    <FaFacebookSquare className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.linkedin.com/" target="_blanck">
                    <FaLinkedin className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                    <a href="https://www.youtube.com/" target="_blanck">
                     <IoLogoYoutube className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                  <li>
                   <a href="https://web.telegram.org/a/" target="_blanck">
                    <FaTelegram className="text-2xl cursor-pointer" />
                    </a>
                  </li>
                </ul>
              </div>
              <div className="space-y-2">
                <h1 className="font-bold">Currently working on</h1>
                <div className="flex space-x-5">
                  <SiMongodb className="text-xl md:text-3xl hover:scale-110 duration-200 " />
                  <SiExpress className="text-xl md:text-3xl hover:scale-110 duration-200 " />
                  <FaNodeJs className="text-xl md:text-3xl hover:scale-110 duration-200 " />
                  <FaReact className="text-xl md:text-3xl hover:scale-110 duration-200 " />
                </div>
              </div>
            </div>
          </div>
          <div className="md:w-1/2 flex justify-center md:ml-10 md:mt-10 mt-2 order-1">
          <img src={imgportfolio} alt="" className=" lg:h-[400px] lg:w-[400px] h-[200px] w-[200px] rounded-full border-8 border-blue-700  hover:shadow-[0_0_25px_8px_rgba(37,99,235,0.7)] text-xl md:text-3xl hover:scale-110 duration-400 " />
          </div>
        </div>
      </div>
      {/* <br /> */}
      {/* <hr /> */}
    </>
  );
}
