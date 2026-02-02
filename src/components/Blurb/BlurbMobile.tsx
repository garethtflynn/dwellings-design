import React from "react";
import Image from "next/image";

function BlurbMobile() {
  return (
    <div className="min-h-screen flex flex-col justify-between items-center bg-pebble pt-16 px-3">
      <div className="h-[40vh] flex justify-center items-center">
        <p className="text-cloud text-[50px]/14 font-semibold">
          Our staging is designed to stand out, helping listings capture
          attention and convert interest into offers.
        </p>
      </div>
      <div className="w-full h-[40vh] rounded-[15] pb-10">
        <div className="flex justify-center items-center h-full">
          <Image
            src="/28Calming Mdws.jpg"
            alt="king st"
            width={450}
            height={100}
            quality={100}
            className="rounded-[30]"
          />
        </div>
      </div>
    </div>
  );
}

export default BlurbMobile;