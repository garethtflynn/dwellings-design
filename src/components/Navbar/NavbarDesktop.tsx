"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

function NavbarDesktop() {
  const navItems = [
    { id: 3, text: "Services", link: "#services" },
    { id: 1, text: "About", link: "#about" },
    { id: 4, text: "Contact", link: "#contact" },
    { id: 2, text: "Gallery", link: "#gallery" },
  ];

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    link: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(link);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="flex justify-between items-center h-fit w-full pr-4 bg-slate">
      <Link
        href="#home"
        className="py-2 pl-2"
        onClick={(e) => handleNavClick(e, "#home")}
      >
        <Image src="/whiteLogoNew.PNG" alt="logo" width={65} height={100} />
      </Link>
      <ul className="hidden lg:flex items-center flex-wrap justify-end">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.link}
            className="p-3 font-semibold text-cloud text-xl"
            onClick={(e) => handleNavClick(e, item.link)}
          >
            {item.text}
          </Link>
        ))}
        <li><a href="https://portal.dwellingsdesignstaging.com/#apply" className="block p-3 font-semibold text-cloud text-xl">Work With Us</a></li>
        <li><a href="https://portal.dwellingsdesignstaging.com/" className="block px-4 py-2 mx-2 border border-cloud rounded font-semibold text-cloud text-xl">Customer Login</a></li>
      </ul>
    </div>
  );
}

export default NavbarDesktop;

