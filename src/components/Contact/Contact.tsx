import React from "react";
import ContactDesktop from "./ContactDesktop";
import ContactMobile from "./ContactMobile";

function Contact() {
  return (
    <div className="about">
      <div className="hidden md:block">
        <ContactDesktop />
      </div>
      <div className="block md:hidden">
        <ContactMobile />
      </div>
    </div>
  );
}

export default Contact;
