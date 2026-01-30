import React from "react";
import Image from "next/image";

import background from "../../../public/baker 1.jpg";

function HomeDesktop() {
  return (
    //
    <div className="min-h-full flex flex-col border-b border-cloud">
      <div className="pt-6">
        <p className="text-9xl text-pebble tracking-tight leading-none text-shadow-sm text-shadow-cloud/30">
          Dwellings Design <br /> Staging
        </p>
      </div>
      <div className="flex justify-end pt-15">
        <Image
          src={background}
          alt="Background"
          className="rounded"
          // fill
          // style={{ objectFit: "contain" }}
          // quality={100}
          priority
          width={1000}
          height={1000}
        />
      </div>
      <div className="flex place-self-end pb-4">
        <p className="text-xl text-pebble italic pl-1 tracking-tight pr-10 pt-10">
          Preparing Your Home & Creating Relationships
        </p>
      </div>
    </div>
  );
}

export default HomeDesktop;
