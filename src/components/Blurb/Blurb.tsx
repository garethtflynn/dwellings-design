import React from "react";
import BlurbDesktop from "./BlurbDesktop";
import BlurbMobile from "./BlurbMobile";

function Blurb() {
  return (
    <div className="about">
      <div className="hidden md:block">
        <BlurbDesktop />
      </div>
      <div className="block md:hidden">
        <BlurbMobile />
      </div>
    </div>
  );
}

export default Blurb;
