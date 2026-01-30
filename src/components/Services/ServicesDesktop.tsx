import React from "react";
import Image from "next/image";

function ServicesDesktop() {
  return (
    <div className="min-h-full w-full flex flex-col border-b border-cloud relative overflow-hidden py-7">
      {/* Background logos */}
      <div className="absolute inset-0 pointer-events-none">
        {/* Logo 1 - for "How It Works" section */}
        {/* <div className="absolute top-[15%] left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[800px]">
          <Image
            src="/transLogoSlate.PNG"
            alt=""
            fill
            className="object-contain opacity"
          />
        </div> */}

        {/* Logo 2 - for "The Details" section */}
        <div className="absolute top-[50%] left-1/2 -translate-x-1/2 w-full max-w-200 h-200">
          <Image
            src="/transLogoSlate.PNG"
            alt=""
            fill
            className="object-contain opacity scale-200"
          />
        </div>

        {/* Logo 3 - for "Pricing" section */}
        {/* <div className="absolute top-[75%] left-1/2 -translate-x-1/2 w-full max-w-[800px] h-[800px]">
          <Image
            src="/transLogoSlate.PNG"
            alt=""
            fill
            className="object-contain opacity"
          />
        </div> */}
      </div>

      <div className="relative z-10">
        <div className="flex flex-col">
          <h1 className="text-9xl text-pebble pr-3 self-end">Services</h1>
        </div>

        {/* how does it work */}
        <div className="grid grid-cols-2">
          <div className="bg-pebble w-3/4 flex flex-col justify-evenly h-[50vh] rounded-md py-5 self-start mx-6">
            <h2 className="text-8xl pt-4 pl-4 text-cloud">How It Works</h2>
            <p className="text-iron w-3/4 pl-7 text-4xl">
              We provide strategic home staging services that prepare properties
              for the market. From space planning and furniture selection to
              art, accessories, and final styling, we design each home to
              highlight its strengths and appeal to today&apos;s buyers.
            </p>
          </div>
          <div className="text-cloud pt-48 space-y-10 w-10/12">
            <h3 className="text-4xl font-semibold">Consultation</h3>
            <p className="text-2xl">
              We start with an on-site or virtual consultation to walk through
              the property, assess layout and condition, and identify
              opportunities to maximize buyer appeal. We consider the target
              buyer, price point, and market strategy for each listing.
            </p>
            <h3 className="text-4xl font-semibold">Design & Planning</h3>
            <p className="text-2xl">
              Based on our assessment, we create a customized staging plan. This
              includes space planning, furniture selection, and styling
              direction tailored specifically to the home&apos;s layout and
              architectural features.
            </p>
            <h3 className="text-4xl font-semibold">Staging Day</h3>
            <p className="text-2xl">
              Our team installs furniture, art, and accessories, transforming
              the home into a cohesive, market-ready space. Each room is styled
              to feel balanced, functional, and inviting.
            </p>
            <h3 className="text-4xl font-semibold">Photography & Showings</h3>
            <p className="text-2xl">
              The staged home is ready for professional photography and
              showings, ensuring it presents beautifully online and in person.
            </p>
            <h3 className="text-4xl font-semibold">De-Staging</h3>
            <p className="text-2xl">
              Once the home goes under contract or at the end of the staging
              period, we return to carefully remove all staging items.
            </p>
          </div>

          {/* the Details */}
          <div className="text-cloud pt-60 space-y-10 pl-4 w-10/12">
            <h3 className="text-4xl font-semibold">
              How long does staging last?
            </h3>
            <p className="text-2xl">
              Staging is included for up to 30 days from installation.
              Extensions are available if needed, with renewal packages starting
              at $275 per week for the basic package. Pricing may vary based on
              added services or inventory.
            </p>
            <h3 className="text-4xl font-semibold">
              Do you stage occupied homes?
            </h3>
            <p className="text-2xl">
              No. We specialize exclusively in vacant home staging, fully
              furnishing and styling empty properties to showcase space, flow,
              and buyer appeal.
            </p>
            <h3 className="text-4xl font-semibold">
              When do you charge for your services?
            </h3>
            <p className="text-2xl">
              Payment isn&apos;t due until your home closes. This allows sellers
              and agents to benefit from professional staging with no upfront
              cost, helping listings sell faster and for more.
            </p>
            <h3 className="text-4xl font-semibold">
              What areas do you service?
            </h3>
            <p className="text-2xl">
              We serve the greater Grand Rapids area within approximately 30
              miles. We&apos;re happy to travel throughout West Michigan;
              projects outside our standard service area may include a mileage
              fee of up to $200, noted on the invoice.
            </p>
          </div>

          <div className="bg-pebble w-3/4 flex flex-col justify-evenly h-[50vh] rounded-md py-5 justify-self-end mt-36 mx-6">
            <h2 className="text-8xl pt-4 pl-4 text-cloud">The Details</h2>
            <p className="text-iron w-3/4 pl-7 text-4xl">
              Our goal is to create polished, cohesive spaces that photograph
              beautifully, show effortlessly, and help homes sell faster and for
              more.
            </p>
          </div>

          {/* pricing */}
          <div className="bg-pebble w-3/4 flex flex-col justify-evenly h-[50vh] rounded-md py-5 self-start mt-24 mx-6">
            <h2 className="text-8xl pt-4 pl-4 text-cloud">Pricing</h2>
            <p className="text-iron w-3/4 pl-7 text-4xl">
              We only charge for staging once your home closes, giving sellers
              and agents the full impact of a beautifully staged listing with
              zero upfront cost.
            </p>
          </div>
          <div className="text-cloud pt-52 space-y-10">
            <h3 className="text-4xl font-semibold">Basic Staging Package</h3>
            <p className="text-2xl">
              Our Basic Staging Package includes a full stage of the living
              room, dining room, kitchen, primary bedroom, main bathroom, and
              secondary bathroom (when applicable). Staging is provided for 30
              days at an investment of $1,500.
            </p>
            <p className="pt-5 text-2xl">
              We are happy to offer a complimentary walk-through of the property
              prior to the staging date, if desired. During this visit,
              we&apos;ll assess the space, discuss your goals, and help you
              select from a variety of optional add-ons to further enhance your
              home&apos;s presentation.
            </p>
            <h3 className="text-4xl font-semibold pt-5">Add Ons</h3>
            <p className="text-2xl">Additional Bathroom: $75</p>
            <p className="text-2xl">Additional Bedrooms: $350</p>
            <p className="text-2xl">Office: $250</p>
            <p className="text-2xl">Exterior: $150</p>
            <p className="text-2xl">
              Additional Living Space: Starting at $600
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ServicesDesktop;
