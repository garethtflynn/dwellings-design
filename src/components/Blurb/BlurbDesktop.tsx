import React from "react";
import Image from "next/image";

function BlurbDesktop() {
  return (
    <div className="min-h-screen flex flex-col bg-pebble">
      <div className="h-fit w-11/12 pt-6 pl-6">
        <p className="text-cloud text-[70px]/19 font-semibold px-3">
          Our staging is designed to stand out, helping listings capture
          attention and convert interest into offers.
        </p>
      </div>
        <div className="flex grow items-center justify-end">
          <Image
            src="/28Calming Mdws.jpg"
            alt="kitchen"
            width={700}
            height={100}
            quality={100}
            className="rounded-[30]"
          />
        </div>
    </div>
  );
}

export default BlurbDesktop;
