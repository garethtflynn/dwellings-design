import React from "react";

function Footer() {
  const footerYear = new Date().getFullYear();
  return (
    <footer className="bg-slate text-cloud/50 flex flex-wrap gap-x-5 gap-y-2 items-center justify-center text-xs md:text-sm py-3 h-fit w-full font-extralight">
      <p>©{footerYear} Dwellings Design Staging. All Rights Reserved.</p>
      <a className="text-cloud" href="https://portal.dwellingsdesignstaging.com/#apply">Work With Us</a>
      <a className="text-cloud" href="https://portal.dwellingsdesignstaging.com/">Customer Login</a>
    </footer>
  );
}

export default Footer;
