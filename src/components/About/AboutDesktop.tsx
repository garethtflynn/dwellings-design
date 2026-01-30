import React from "react";
import Image from "next/image";

function AboutDesktop() {
  return (
    <div className="min-h-screen border-b border-cloud flex flex-col">
      <div className="md:grid grid-cols-2 grow w-full py-4">
        <div className="flex flex-col">
          <p className="text-8xl text-cloud pt-5 pl-3 font-extralight">About</p>
          <div className="flex justify-center items-center h-full">
            <Image
              src="/headshot.jpg"
              alt="head shot"
              width={400}
              height={100}
              className="rounded-md"
            />
          </div>
        </div>
        <div className="flex flex-col justify-center bg-pebble w-full h-full rounded-md">
          <div className="space-y-10 w-10/12 pl-10">
            <h2 className="text-6xl text-cloud">Why</h2>
            <p className="text-cloud text-4xl">
              My design journey began in 1992, and what started as a passion has
              grown into decades of hands-on experience. Design has always been
              more than a career for me, it&apos;s how I see and shape spaces to
              tell a story.
            </p>
            <h2 className="text-cloud text-6xl">Design Philosophy</h2>
            <p className="text-cloud text-4xl">
              My style focuses on clean, cohesive interiors. Elevated through
              thoughtful details and a neutral palette with a modern, refreshed
              approach.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AboutDesktop;
