import React from "react";
import Image from "next/image";

function BlurbDesktop() {
  return (
    <div className="min-h-screen flex flex-col bg-pebble">
      <div className="h-[45vh] flex justify-center items-center">
        <p className="text-cloud text-8xl px-3">
          Our staging is designed to stand out, helping listings capture
          attention and convert interest into offers.
        </p>
      </div>
      <div className="bg-pebble w-full rounded">
        <div className="flex justify-end">
          <Image
            src="/calm meadow1.jpg"
            alt="meadow1"
            width={1000}
            height={100}
            quality={100}
            className="rounded-md"
          />
        </div>
      </div>
    </div>
  );
}

export default BlurbDesktop;
