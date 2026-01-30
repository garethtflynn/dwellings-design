import React from "react";
import GalleryDesktop from "./GalleryDesktop";
import GalleryMobile from "./GalleryMobile";

function Gallery() {
  return (
    <div className="about">
      <div className="hidden md:block">
        <GalleryDesktop />
      </div>
      <div className="block md:hidden">
        <GalleryMobile />
      </div>
    </div>
  );
}

export default Gallery;
