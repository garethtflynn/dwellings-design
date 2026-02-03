import React from "react";
import Image from "next/image";

function HomeMobile() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center bg-slate ">
      <div className="h-[33vh] flex w-full items-center">
        <h1 className="text-[43px]/tight text-pebble font-semibold pl-3">DWELLINGS<br/>DESIGN STAGING</h1>
      </div>
      <div className="w-full pt-15">
        <Image
          src="/24Calming Mdws.jpg"
          alt="background"
          className="rounded-[15]"
          //   fill
          style={{ objectFit: "contain" }}
          quality={100}
          priority
          width={1000}
          height={1000}
        />
      </div>
      {/* <div className="border-b border-cloud w-11/12 mt-auto"></div> */}
    </div>
  );
}

export default HomeMobile;
