"use client";

import React, { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AiOutlineClose } from "react-icons/ai";
import { IoIosMenu } from "react-icons/io";


function NavbarMobile() {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { id: 2, text: "Services", link: "#services" },
    { id: 1, text: "About", link: "#about" },
    { id: 3, text: "Contact", link: "#contact" },
    { id: 4, text: "Gallery", link: "#gallery" },
  ];

  const handleToggleMenu = () => {
    setIsOpen(!isOpen);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, link: string) => {
    e.preventDefault();
    setIsOpen(false); 
    const element = document.querySelector(link);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <div className="flex justify-between items-center h-16 w-full px-4 bg-slate relative z-120">
        <Link 
          href="#home"
          onClick={(e) => handleNavClick(e, '#home')}
        >
          <Image src="/whiteLogoNew.PNG" alt="logo" width={40} height={50} />
        </Link>
        <div
          onClick={handleToggleMenu}
          className="block lg:hidden cursor-pointer relative w-7.5 h-7.5"
        >
          <div
            className={`absolute inset-0 transition-all duration-300 ${
              isOpen ? "opacity-0 rotate-90" : "opacity-100 rotate-0"
            }`}
          >
            <IoIosMenu size={30} className="text-cloud" />
          </div>
          <div
            className={`absolute inset-0 transition-all duration-300 ${
              isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-90"
            }`}
          >
            <AiOutlineClose size={30} className="text-cloud" />
          </div>
        </div>
      </div>

      {/* Render menu in portal-like manner */}
      {isOpen && (
        <div className="fixed top-0 left-0 w-screen h-screen z-100">
          <div
            className="absolute inset-0 bg-slate/95"
            onClick={handleToggleMenu}
          />
          <div className="absolute inset-0 flex items-center justify-center">
            <ul className="flex flex-col items-center space-y-6 p-8">
              {navItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.link}
                    className="text-cloud text-2xl hover:text-opacity-70 transition-all"
                    onClick={(e) => handleNavClick(e, item.link)}
                  >
                    {item.text}
                  </Link>
                </li>
              ))}
              <li><a href="https://portal.dwellingsdesignstaging.com/#apply" className="text-cloud text-2xl">Work With Us</a></li>
              <li><a href="https://portal.dwellingsdesignstaging.com/" className="text-cloud text-2xl">Customer Login</a></li>
            </ul>
          </div>
        </div>
      )}
    </>
  );
}

export default NavbarMobile;