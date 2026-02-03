import React from "react";

function Footer() {
  const footerYear = new Date().getFullYear();
  return (
    <footer className="bg-slate text-cloud/50 flex justify-center text-sm md:text-lg py-3 h-fit w-full font-extralight">
      <p>©{footerYear} Dwellings Design Staging. All Rights Reserved.</p>
    </footer>
  );
}

export default Footer;
