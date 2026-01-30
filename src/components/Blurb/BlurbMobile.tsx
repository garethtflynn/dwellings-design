import React from "react";
import Image from "next/image";

function BlurbMobile() {
  return (
    <div className="min-h-screen flex flex-col items-center bg-pebble ">
      <div className="h-[45vh] flex justify-center items-center">
        <p className="text-cloud text-5xl">
          Our staging is designed to stand out, helping listings capture
          attention and convert interest into offers.
        </p>
      </div>
      <div className="bg-pebble w-full h-[45vh] rounded mt-7">
        <div className="flex justify-center items-center h-full">
          <Image
            src="/calm meadow1.jpg"
            alt="head shot"
            width={450}
            height={100}
            quality={100}
            className="rounded-md"
          />
        </div>
      </div>
    </div>
  );
}

export default BlurbMobile;