import React from "react";
import ServicesDesktop from "./ServicesDesktop";
import ServicesMobile from "./ServicesMobile";

function Services() {
  return (
    <div className="about">
      <div className="hidden md:block">
        <ServicesDesktop />
      </div>
      <div className="block md:hidden">
        <ServicesMobile />
      </div>
    </div>
  );
}

export default Services;
