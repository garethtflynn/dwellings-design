import React from "react";
import Image from "next/image";


function HomeDesktop() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="pt-20">
        <p className="text-8xl text-pebble font-semibold leading-none pl-5">
          DWELLINGS DESIGN <br /> STAGING
        </p>
      </div>
      <div className="flex justify-end pt-16 pb-16">
        <Image
          src='/24Calming Mdws.jpg'
          alt="Background"
          className="rounded-[30]"
          // fill
          // style={{ objectFit: "contain" }}
          // quality={100}
          priority
          width={850}
          height={1500}
        />
      </div>
      <div className="border-b border-cloud mx-6 mt-auto"></div>
    </div>
  );
}

export default HomeDesktop;
