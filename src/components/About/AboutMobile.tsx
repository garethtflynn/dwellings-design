import React from "react";
import Image from "next/image";

function AboutMobile() {
  return (
    <div className="min-h-screen flex flex-col justify-center items-center">
      <div className="h-[55vh] w-full flex flex-col justify-around">
        <h1 className="text-5xl text-pebble pl-3">ABOUT</h1>
        <div className="flex flex-col place-content-center text-pebble px-3 space-y-4">
          <h3 className="text-3xl font-semibold">Why</h3>
          <p className="text-base/tight">
            My design journey began in 1992, and what started as a passion has
            grown into decades of hands-on experience. Design has always been
            more than a career for me, it&apos;s how I see and shape spaces to
            tell a story.
          </p>
          <h3 className="text-3xl pt-8 font-semibold">Design Philosophy</h3>
          <p className="text-base/tight">
            My style focuses on clean, cohesive interiors. Elevated through
            thoughtful details and a neutral palette with a modern, refreshed
            approach.
          </p>
        </div>
      </div>
      <div className="bg-pebble w-full h-[45vh] rounded mt-7">
        <div className="flex justify-center items-center h-full">
          <Image
            src="/headShot.jpg"
            alt="head shot"
            width={250}
            height={100}
            quality={100}
            className="rounded-[15]"
          />
        </div>
      </div>
    </div>
  );
}

export default AboutMobile;
