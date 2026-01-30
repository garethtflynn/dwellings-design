import React from "react";
import HomeDesktop from "./HomeDesktop";
import HomeMobile from "./HomeMobile";

function Home() {
  return (
    <div className="about">
      <div className="hidden md:block">
        <HomeDesktop />
      </div>
      <div className="block md:hidden">
        <HomeMobile />
      </div>
    </div>
  );
}

export default Home;
