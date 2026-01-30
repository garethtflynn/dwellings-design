// "use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
// import { AiOutlineClose, AiOutlineMenu } from "react-icons/ai";

function NavbarDesktop() {

  const navItems = [
    { id: 3, text: "Services", link: "#services" },
    { id: 1, text: "About", link: "#about" },
    { id: 4, text: "Contact", link: "#contact" },
    { id: 2, text: "Gallery", link: "#gallery" },
  ];

  return (
    <div className="flex justify-between items-center h-fit w-full pr-4 bg-transparent z-50 fixed top-0 left-0 right-0">
      <Link href="#home" className="">
        <Image src="/whiteLogoNew.PNG" alt="logo" width={100} height={100} />
      </Link>
      <ul className="hidden md:flex">
        {navItems.map((item) => (
          <Link
            key={item.id}
            href={item.link}
            className="p-4 m-2 text-cloud text-2xl"
          >
            {item.text}
          </Link>
        ))}
      </ul>
    </div>
  );
}

export default NavbarDesktop;
