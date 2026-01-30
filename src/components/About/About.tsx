import React from "react";
import AboutDesktop from "./AboutDesktop";
import AboutMobile from "./AboutMobile";

function About() {
  return (
    <div className="about">
      <div className="hidden md:block">
        <AboutDesktop />
      </div>
      <div className="block md:hidden">
        <AboutMobile />
      </div>
    </div>
  );
}

export default About;
