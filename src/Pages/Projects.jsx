import React from "react";
import portecom from "../assets/portecom.jpg";
import porat from "../assets/porat.png";
import taskpot from "../assets/taskpot.jpg";
import muspot from "../assets/muspot.jpg";
import Daspot from "../assets/Dashpot.jpg";
import Wordpot from "../assets/Wordpot.jpg";

export default function Projects() {
  return (
    <>
      <div className="max-w-full container mx-auto  px-10 md:px-20 md:py-20 py-10 ">
        <h1 className="text-4xl font-bold text-center text-blue-700 mb-15">
          Projects
        </h1>
        <div className=" grid lg:grid-cols-3 md:grid-cols-2 gap-10 lg:px-20 lg:mx-6  ">
          <div className="relative">
            <img
              src={portecom}
              className="w-full h-65 sm:h-55 md:h-65 object-fill rounded-2xl"
              alt=""
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/40 text-white p-4 rounded-2xl opacity-0 hover:opacity-100 duration-300 shadow-lg hover:shadow-red-300 ">
                <h1>E-Commerce Website</h1>
                <p>Full-stack web development with React and Node.js</p>
                <button className="border w-35 py-1 mt-2 rounded">View project</button>
            </div>
          </div>
          <div className="relative">
            <img
              src={porat}
              className="w-full h-65 sm:h-55 md:h-65 object-fill rounded-2xl"
              alt=""
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/40 text-white p-4 rounded-2xl opacity-0 hover:opacity-100 duration-300 shadow-lg hover:shadow-red-300 ">
                <h1>E-Commerce Website</h1>
                <p>Full-stack web development with React and Node.js</p>
                <button className="border w-35 py-1 mt-2 rounded">View project</button>
            </div>
          </div>
          <div className="relative">
            <img
              src={taskpot}
              className="w-full h-65 sm:h-55 md:h-65 object-fill rounded-2xl"
              alt=""
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/40 text-white p-4 rounded-2xl opacity-0 hover:opacity-100 duration-300 shadow-lg hover:shadow-red-300 ">
                <h1>E-Commerce Website</h1>
                <p>Full-stack web development with React and Node.js</p>
                <button className="border w-35 py-1 mt-2 rounded">View project</button>
            </div>
          </div>
          <div className="relative">
            <img
              src={muspot}
              className="w-full h-65 sm:h-55 md:h-65 object-fill rounded-2xl"
              alt=""
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/40 text-white p-4 rounded-2xl opacity-0 hover:opacity-100 duration-300 shadow-lg hover:shadow-red-300 ">
                <h1>E-Commerce Website</h1>
                <p>Full-stack web development with React and Node.js</p>
                <button className="border w-35 py-1 mt-2 rounded">View project</button>
            </div>
          </div>
          <div className="relative">
            <img
              src={Daspot}
              className="w-full h-65 sm:h-55 md:h-65 object-fill rounded-2xl"
              alt=""
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/40 text-white p-4 rounded-2xl opacity-0 hover:opacity-100 duration-300 shadow-lg hover:shadow-red-300 ">
                <h1>E-Commerce Website</h1>
                <p>Full-stack web development with React and Node.js</p>
                <button className="border w-35 py-1 mt-2 rounded">View project</button>
            </div>
          </div>
          <div className="relative">
            <img
              src={Wordpot}
              className="w-full h-65 sm:h-55 md:h-65 object-fill rounded-2xl"
              alt=""
            />
            <div className="absolute inset-0 flex flex-col justify-center items-center text-center bg-black/40 text-white p-4 rounded-2xl opacity-0 hover:opacity-100 duration-300 shadow-lg hover:shadow-red-300 ">
                <h1>E-Commerce Website</h1>
                <p>Full-stack web development with React and Node.js</p>
                <button className="border w-35 py-1 mt-2 rounded">View project</button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
