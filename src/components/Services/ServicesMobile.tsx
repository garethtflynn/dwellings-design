import React from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

function ServicesMobile() {
  return (
    <div className="min-h-full w-full flex flex-col relative">
      {/* backgrounnd logos */}
      <div className="absolute inset-0 pointer-events-none">
        {/* how it works */}
        <div className="absolute top-[5%] left-1/2 -translate-x-1/2 w-full max-w-125 h-150">
          <Image
            src="/transLogoSlate.PNG"
            alt=""
            fill
            className="object-contain scale-150"
          />
        </div>

        {/* deatils */}
        <div className="absolute top-[40%] left-1/2 -translate-x-1/2 w-full max-w-125 h-150">
          <Image
            src="/transLogoSlate.PNG"
            alt=""
            fill
            className="object-contain scale-150"
          />
        </div>

        {/* pricing */}
        <div className="absolute top-[75%] left-1/2 -translate-x-1/2 w-full max-w-125 h-150">
          <Image
            src="/transLogoSlate.PNG"
            alt=""
            fill
            className="object-contain scale-150"
          />
        </div>
      </div>

      <div className="relative z-10">
        <ScrollReveal direction="fade">
          <div className="flex flex-col">
            <h1 className="text-5xl self-end pb-6 text-pebble pr-3">SERVICES</h1>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="fade">
          <div className="bg-pebble h-[45vh] w-7/12 rounded-[15] ml-3 p-4 mt-6">
            <div className="flex flex-col justify-around h-full">
              <h2 className="text-4xl text-cloud font-semibold">How It Works</h2>
              <div>
                <p className="text-iron font-semibold text-base/tight">
                  We provide strategic home staging services that prepare
                  properties for the market. From space planning and furniture
                  selection to art, accessories, and final styling, we design
                  each home to highlight its strengths and appeal to
                  today&apos;s buyers.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="fade">
          <div className="text-cloud pt-4 px-3 space-y-4">
            <h3 className="text-2xl font-semibold">Consultation</h3>
            <p className="text-base/tight">
              We start with an on-site or virtual consultation to walk through
              the property, assess layout and condition, and identify
              opportunities to maximize buyer appeal. We consider the target
              buyer, price point, and market strategy for each listing.
            </p>
            <h3 className="text-2xl font-semibold">Design & Planning</h3>
            <p className="text-base/tight">
              Based on our assessment, we create a customized staging plan. This
              includes space planning, furniture selection, and styling
              direction tailored specifically to the home&apos;s layout and
              architectural features.
            </p>
            <h3 className="text-2xl font-semibold">Staging Day</h3>
            <p className="text-base/tight">
              Our team installs furniture, art, and accessories, transforming
              the home into a cohesive, market-ready space. Each room is styled
              to feel balanced, functional, and inviting.
            </p>
            <h3 className="text-2xl font-semibold">Photography & Showings</h3>
            <p className="text-base/tight">
              The staged home is ready for professional photography and
              showings, ensuring it presents beautifully online and in person.
            </p>
            <h3 className="text-2xl font-semibold">De-Staging</h3>
            <p className="text-base/tight">
              Once the home goes under contract or at the end of the staging
              period, we return to carefully remove all staging items.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="fade">
          <div className="flex flex-col pt-15">
            <div className="bg-pebble h-[45vh] w-7/12 rounded-[15] p-4 self-end mr-3">
              <div className="flex flex-col justify-around h-full">
                <h2 className="text-4xl text-cloud font-semibold">The<br/>Details</h2>
                <p className="text-iron text-base/tight font-semibold">
                  Our goal is to create polished, cohesive spaces that
                  photograph beautifully, show effortlessly, and help homes sell
                  faster and for more.
                </p>
              </div>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="fade">
          <div className="text-cloud pt-4 px-3 space-y-4">
            <h3 className="text-2xl font-semibold">
              How long does staging last?
            </h3>
            <p className="text-base/tight">
              Staging is included for up to 30 days from installation.
              Extensions are available if needed, with renewal packages starting
              at $275 per week for the basic package. Pricing may vary based on
              added services or inventory.
            </p>
            <h3 className="text-2xl font-semibold">
              Do you stage occupied homes?
            </h3>
            <p className="text-base/tight">
              No. We specialize exclusively in vacant home staging, fully
              furnishing and styling empty properties to showcase space, flow,
              and buyer appeal.
            </p>
            <h3 className="text-2xl font-semibold">
              When do you charge for your services?
            </h3>
            <p className="text-base/tight">
              Payment isn&apos;t due until your home closes. This allows sellers
              and agents to benefit from professional staging with no upfront
              cost, helping listings sell faster and for more.
            </p>
            <h3 className="text-2xl font-semibold">
              What areas do you service?
            </h3>
            <p className="text-base/tight">
              We serve the greater Grand Rapids area within approximately 30
              miles. We&apos;re happy to travel throughout West Michigan;
              projects outside our standard service area may include a mileage
              fee of up to $200, noted on the invoice.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="fade">
          <div className="bg-pebble h-[45vh] w-7/12 rounded-[15] p-4 ml-3 mt-20">
            <div className="flex flex-col justify-around h-full">
              <h2 className="text-4xl text-cloud font-semibold">Pricing</h2>
              <p className="text-iron text-base/tight font-semibold">
                We only charge for staging once your home closes, giving sellers
                and agents the full impact of a beautifully staged listing with
                zero upfront cost.
              </p>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal direction="fade">
          <div className="text-cloud pt-4 pb-12 px-3 space-y-4">
            <h3 className="text-2xl font-semibold">Basic Staging Package</h3>
            <p className="text-base/tight">
              Our Basic Staging Package includes a full stage of the living
              room, dining room, kitchen, primary bedroom, main bathroom, and
              secondary bathroom (when applicable). Staging is provided for 30
              days at an investment of $1,500.
            </p>
            <p className="pt-5 text-base/tight">
              We are happy to offer a complimentary walk-through of the property
              prior to the staging date, if desired. During this visit,
              we&apos;ll assess the space, discuss your goals, and help you
              select from a variety of optional add-ons to further enhance your
              home&apos;s presentation.
            </p>
            <h3 className="text-2xl font-semibold pt-5">Add Ons</h3>
            <p className="pt-1">Additional Bathroom: $75</p>
            <p className="pt-1">Additional Bedrooms: $350</p>
            <p className="pt-1">Office: $250</p>
            <p className="pt-1">Exterior: $150</p>
            <p className="pt-1">Additional Living Space: Starting at $600</p>
          </div>
        </ScrollReveal>
      </div>
    </div>
  );
}

export default ServicesMobile;
