import React from "react";
import imgportfolio from "../assets/imgportfolio.jpg"

export default function About() {
  return (
    <>
      <div className="max-w-full container mx-auto  bg-gray-50">
        <div className="mt-10 py-20">
      <h1 className="text-4xl font-bold text-center text-blue-700">About Me</h1>
      <div className=" justify-center">
        
        <div className="flex  justify-center items-center gap-6 my-10 md:flex-row flex-col ">
        <div className="md:w-1/2  px-2">
          <p className="text-justify  leading-[1.6]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim
            ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut
            aliquip ex ea commodo consequat. Duis aute irure dolor in
            reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla
            pariatur.
          </p>
          <p className="text-justify  leading-[1.6] ">
            Excepteur sint occaecat cupidatat non proident, sunt in culpa qui
            officia deserunt mollit anim id est laborum. Sed ut perspiciatis
            unde omnis iste natus error sit voluptatem accusantium doloremque
            laudantium, totam rem aperiam, eaque ipsa quae ab illo inventore
            veritatis et quasi architecto beatae vitae dicta sunt explicabo.
          </p>
          <p className="text-justify  leading-[1.6] ">
            Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut
            fugit, sed quia consequuntur magni dolores eos qui ratione
            voluptatem sequi nesciunt. Neque porro quisquam est, qui dolorem
            ipsum quia dolor sit amet, consectetur, adipisci velit, sed quia non
            numquam eius modi tempora incidunt ut labore et dolore magnam
            aliquam quaerat voluptatem.
          </p>
          <br />
          <div>
          <h1 className="text-2xl font-bold text-blue-700">Skills</h1>
          <div className="my-2 flex flex-wrap gap-3">
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">HTML</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">CSS</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">Javascript</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">react</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">Node.js</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">Python</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">PHP</span>
          </div>
          <div className="flex flex-wrap gap-3">
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">MySQL</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">Git</span>
            <span className="bg-blue-500 font-medium text-white py-1 px-3 rounded-3xl">Figma</span>
          </div>
          </div>
        </div>
        <div className=" md:w-100 mt-10">
        <img src={imgportfolio} className="md:h-80 md:w-80 lg:mb-50 rounded-2xl md:mx-5" alt="" />
        </div>
      </div>
      </div>
      </div>
    </div>
    </>
  );
}
