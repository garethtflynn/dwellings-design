import React from "react";
import Image from "next/image";

function AboutDesktop() {
  return (
    <div className="min-h-screen flex flex-col">
      <div className="md:grid grid-cols-[60%_40%] grow w-full py-">
        <div className="flex flex-col">
          <p className="text-6xl text-pebble pt-6 pl-6">ABOUT</p>
          <div className="flex justify-center items-center h-full">
            <Image
              src="/headShot.jpg"
              alt="head shot"
              width={300}
              height={100}
              quality={100}
              className="rounded-[30]"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center  bg-pebble w-full h-full ">
          <div className="space-y-7 w-10/12 pl-10">
            <h2 className="text-5xl font-semibold text-cloud">Why</h2>
            <p className="text-cloud text-2xl/tight">
              My design journey began in 1992, and what started as a passion has
              grown into decades of hands-on experience. Design has always been
              more than a career for me, it&apos;s how I see and shape spaces to
              tell a story.
            </p>
            <h2 className="text-cloud font-semibold text-5xl">
              Design Philosophy
            </h2>
            <p className="text-cloud text-2xl/tight">
              My style focuses on clean, cohesive interiors. Elevated through
              thoughtful details and a neutral palette with a modern, refreshed
              approach.
            </p>
          </div>
        </div>
      </div>
      {/* <div className="border-b border-cloud mx-6"></div> */}
    </div>
  );
}

export default AboutDesktop;
