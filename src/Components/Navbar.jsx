import React, { useState, useEffect } from "react";
import { RxCross1 } from "react-icons/rx";
import { MdOutlineMenu } from "react-icons/md";

export default function Navbar() {
  const [menu, setMenu] = useState(false);
  const [activeLink, setActiveLink] = useState("home");

  const navItems = [
    { id: "home", text: "Home" },
    { id: "about", text: "About" },
    { id: "projects", text: "Projects" },
    { id: "resume", text: "Resume" },
    { id: "blog", text: "Blog" },
    { id: "contact", text: "Contact" },
  ];

  // Scroll spy
  useEffect(() => {
    const handleScroll = () => {
      const sections = navItems.map((item) => ({
        id: item.id,
        element: document.getElementById(item.id),
      }));

      const scrollPosition = window.scrollY + 150; // adjust for navbar height

      for (let i = 0; i < sections.length; i++) {
        const sec = sections[i];
        if (sec.element) {
          const top = sec.element.offsetTop;
          const height = sec.element.offsetHeight;

          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveLink(sec.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [navItems]);

  // Smooth scroll + set active
  const scrollToSection = (id) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
      setActiveLink(id);
      setMenu(false); // close mobile menu after click
    }
  };

  return (
    <div className="w-full fixed top-0 z-50 shadow-md bg-white">
      <div className="max-w-screen-2xl mx-auto px-4 md:px-20 h-16 flex items-center justify-between">
        {/* Logo */}
        <div>
          <h3 className="font-semibold text-xl">
            <span className="text-blue-600">a</span>mine
          </h3>
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8">
          {navItems.map((item) => (
            <div
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className="relative cursor-pointer py-2 group"
            >
              <span
                className={`text-base font-medium transition-colors duration-300 ${
                  activeLink === item.id
                    ? "text-blue-900"
                    : "text-black hover:text-blue-400"
                }`}
              >
                {item.text}
              </span>
              <div
                className={`absolute left-0 bottom-0 h-0.5 bg-blue-400 transition-all duration-300 ${
                  activeLink === item.id ? "w-full" : "w-0 group-hover:w-full"
                }`}
              ></div>
            </div>
          ))}
        </div>

        {/* Mobile Menu Icon */}
        <div className="md:hidden" onClick={() => setMenu(!menu)}>
          {menu ? <RxCross1 size={24} /> : <MdOutlineMenu size={24} />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menu && (
        <div className="md:hidden bg-white w-full absolute top-16 left-0">
          <ul className="flex flex-col items-center justify-center space-y-4 font-semibold text-xl py-10">
            {navItems.map((item) => (
              <li
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`cursor-pointer ${
                  activeLink === item.id ? "text-blue-900" : "text-black"
                }`}
              >
                {item.text}
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
