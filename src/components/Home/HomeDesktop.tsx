import React from "react";
import Image from "next/image";


function HomeDesktop() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="pt-16">
        <p className="text-7xl text-pebble font-semibold leading-none pl-5">
          DWELLINGS DESIGN <br /> STAGING
        </p>
      </div>
      <div className="flex justify-end pt-16">
        <Image
          src='/24Calming Mdws.jpg'
          alt="Background"
          className="rounded-[30]"
          // fill
          // style={{ objectFit: "contain" }}
          // quality={100}
          priority
          width={750}
          height={1500}
        />
      </div>
      {/* <div className="flex place-self-end pb-4">
        <p className="text-lg text-pebble italic pl-1 tracking-tight pr-5 pt-4">
          Preparing Your Home
        </p>
      </div> */}
      <div className="border-b border-cloud mx-6 mt-auto"></div>
    </div>
  );
}

export default HomeDesktop;
