import React from "react";

export default function Resume() {
  return (
    <div className="justify-center space-y-6 md:space-y-0 bg-gray-50 lg:h-160">
      <h1 className="text-4xl font-bold text-center text-blue-700 pt-20">Resume</h1>

      <div className="flex flex-col lg:flex-row justify-center mt-10 gap-3">
        <div className="lg:w-150 w-full p-3 ">
          <div className="">
            <h1 className="text-blue-700 font-bold text-[20px] ">Experience</h1>
            <p className="mt-3 font-bold text-[20px]">Frontend Developer</p>
            <p>
              Creating and designing modern, responsive, and animated websites
              using HTML, CSS, and JavaScript. Focused on smooth user
              experiences and creative UI effects.
            </p>
          </div>
          <div className="pt-3">
            <p className="text-blue-700 font-bold text-[20px]">
              Certifications
            </p>
            <ul className="list-disc pl-6 text-[rgb(160,139,123)]">
              <li>Responsive Web Design - FreeCodeCamp</li>
              <li>JavaScript Algorithms & Data Structures</li>
              <li>Frontend Developer - Meta (Coursera)</li>
              <li>React.js Advanced Course</li>
              <li>Git & GitHub Mastery</li>
            </ul>
          </div>
        </div>
        <div className="lg:w-150 w-full p-3 ">
          <h1 className="text-blue-700 font-bold text-[20px] ">Education</h1>
          <i className="text-[rgb(160,139,123)]">
            SDBCT (Sushila Devi Bansal College of Technology)
          </i>
          <i className="text-[rgb(160,139,123)]">2025-Present</i>
          <p className="mt-3 font-bold text-[20px]">
            Bachelor’s Degree in Computer Science
          </p>
          <p>
            Currently a 4th-year student specializing in computer science,
            learning algorithms, programming, and web technologies.
          </p>
          <p className="mt-3 font-bold text-[20px]">High School Diploma</p>
          <i className="text-[rgb(160,139,123)]">Merit H.S School</i>
          <i className="text-[rgb(160,139,123)]">-2018</i>
          <p>
            Graduated from a scientific field with strong foundations in
            mathematics and computer basics.
          </p>
        </div>
      </div>
    </div>
  );
}
