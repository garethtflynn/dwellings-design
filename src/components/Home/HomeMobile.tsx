import React from "react";
import Image from "next/image";

function HomeMobile() {
  return (
    <div className="min-h-screen w-full flex flex-col border-t border-pebble items-center bg-slate">
      <div className="h-[33vh] flex justify-center items-center">
        <h1 className="text-5xl text-pebble">DWELLINGS DESIGN STAGING</h1>
      </div>
      <div className="w-full px-2">
        <Image
          src='/baker 1.jpg'
          alt="background"
          className="rounded-md w-full lg:w-7xl h-auto"
        //   fill
          style={{ objectFit: "contain" }}
          quality={100}
          priority
          width={1000}
          height={1000}
        />
      </div>
      <div className="flex justify-end w-full pt-12">
        <p className="text-cloud italic">Preparing Your Home & Creating Relationships</p>
      </div>
    </div>
  );
}

export default HomeMobile;
