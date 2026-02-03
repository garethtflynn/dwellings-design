import React from "react";
import Image from "next/image";
import ScrollReveal from "@/components/ScrollReveal";

function ServicesDesktop() {
  return (
    <div className="min-h-screen w-full flex flex-col border-b border-cloud relative overflow-hidden py-6">
      {/* Background logo */}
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
        <div className="absolute top-[20%] left-1/2 -translate-x-1/2 w-full max-w-200 h-200">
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
        <ScrollReveal direction="fade">
          <div className="flex flex-col pb-20">
            <h1 className="text-6xl text-pebble pr-6 self-end">SERVICES</h1>
          </div>
        </ScrollReveal>

        {/* how it works */}
        <div className="grid grid-cols-[40%_60%]">
          <ScrollReveal direction="left" delay={0.1}>
            <div className="bg-pebble w-7/9 flex flex-col min-h-[60vh] md:h-auto rounded-[30] p-4 sm:p-5 md:py-5 self-start mx-3 sm:mx-4 md:mx-6">
              <h2 className="text-6xl font-semibold pt-2 md:pt-4 pl-2 pb-10 md:pl-4 text-cloud wrap-break-word">
                How <br />
                It Works
              </h2>
              <p className="text-iron w-full md:w-4/4 md:pl-4 text-lg/tight wrap-break-word px-4 font-semibold">
                We provide strategic home staging services that prepare
                properties for the market. From space planning and furniture
                selection to art, accessories, and final styling, we design each
                home to highlight its strengths and appeal to today&apos;s
                buyers.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="fade">
            <div className="text-cloud pt-35 space-y-4 pr-2">
              <h3 className="text-4xl font-semibold">Consultation</h3>
              <p className="text-lg/tight">
                We start with an on-site or virtual consultation to walk through
                the property, assess layout and condition, and identify
                opportunities to maximize buyer appeal. We consider the target
                buyer, price point, and market strategy for each listing.
              </p>
              <h3 className="text-4xl font-semibold">Design & Planning</h3>
              <p className="text-lg/tight">
                Based on our assessment, we create a customized staging plan.
                This includes space planning, furniture selection, and styling
                direction tailored specifically to the home&apos;s layout and
                architectural features.
              </p>
              <h3 className="text-4xl font-semibold">Staging Day</h3>
              <p className="text-lg/tight">
                Our team installs furniture, art, and accessories, transforming
                the home into a cohesive, market-ready space. Each room is
                styled to feel balanced, functional, and inviting.
              </p>
              <h3 className="text-4xl font-semibold">Photography & Showings</h3>
              <p className="text-lg/tight">
                The staged home is ready for professional photography and
                showings, ensuring it presents beautifully online and in person.
              </p>
              <h3 className="text-4xl font-semibold">De-Staging</h3>
              <p className="text-lg/tight">
                Once the home goes under contract or at the end of the staging
                period, we return to carefully remove all staging items.
              </p>
            </div>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-[60%_40%]">
          {/* the Details */}
          <ScrollReveal direction="fade">
            <div className="text-cloud pt-85 space-y-4 pl-4 w-12/12">
              <h3 className="text-4xl font-semibold">
                How long does staging last?
              </h3>
              <p className="text-lg/tight">
                Staging is included for up to 30 days from installation.
                Extensions are available if needed, with renewal packages
                starting at $275 per week for the basic package. Pricing may
                vary based on added services or inventory.
              </p>
              <h3 className="text-4xl font-semibold">
                Do you stage occupied homes?
              </h3>
              <p className="text-lg/tight">
                No. We specialize exclusively in vacant home staging, fully
                furnishing and styling empty properties to showcase space, flow,
                and buyer appeal.
              </p>
              <h3 className="text-4xl font-semibold">
                When do you charge for your services?
              </h3>
              <p className="text-lg/tight">
                Payment isn&apos;t due until your home closes. This allows
                sellers and agents to benefit from professional staging with no
                upfront cost, helping listings sell faster and for more.
              </p>
              <h3 className="text-4xl font-semibold">
                What areas do you service?
              </h3>
              <p className="text-lg/tight">
                We serve the greater Grand Rapids area within approximately 30
                miles. We&apos;re happy to travel throughout West Michigan;
                projects outside our standard service area may include a mileage
                fee of up to $200, noted on the invoice.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="fade">
            <div className="bg-pebble flex flex-col justify-evenly w-7/9 h-[60vh] rounded-[30] py-5 justify-self-end mt-36 min-h-[60vh] md:h-auto sm:p-5 md:py-5 self-start mx-3 sm:mx-4 md:mx-6">
              <h2 className="text-6xl font-semibold pt-2 pl-2 pb-10 md:pl-4 text-cloud wrap-break-word">
                The <br />
                Details
              </h2>
              <p className="text-iron w-full md:w-4/4 md:pl-4 text-lg/tight wrap-break-word font-semibold px-4">
                Our goal is to create polished, cohesive spaces that photograph
                beautifully, show effortlessly, and help homes sell faster and
                for more.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* pricing */}
        <div className="grid grid-cols-[40%_60%] pt-30">
          <ScrollReveal direction="left" delay={0.1}>
            <div className="bg-pebble w-7/9 flex flex-col justify-around min-h-[60vh] md:h-auto rounded-[30] p-4 sm:p-5 md:py-5 self-start mx-3 sm:mx-4 md:mx-6">
              <h2 className="text-6xl font-semibold pt-2 md:pt-4 pl-2 pb-10 md:pl-4 text-cloud wrap-break-word">
                Pricing
              </h2>
              <p className="text-iron w-full md:w-4/4 md:pl-4 text-lg/tight wrap-break-word px-4 font-semibold">
                We only charge for staging once your home closes, giving sellers
                and agents the full impact of a beautifully staged listing with
                zero upfront cost.
              </p>
            </div>
          </ScrollReveal>

          <ScrollReveal direction="fade">
            <div className="text-cloud pt-35 space-y-4 pr-2 pb-35">
              <h3 className="text-4xl font-semibold">Basic Staging Package</h3>
              <p className="text-lg/tight">
                Our Basic Staging Package includes a full stage of the living
                room, dining room, kitchen, primary bedroom, main bathroom, and
                secondary bathroom (when applicable). Staging is provided for 30
                days at an investment of $1,500.
              </p>
              <p className="text-lg/tight">
                We are happy to offer a complimentary walk-through of the
                property prior to the staging date, if desired. During this
                visit, we&apos;ll assess the space, discuss your goals, and help
                you select from a variety of optional add-ons to further enhance
                your home&apos;s presentation.
              </p>
              <h3 className="text-4xl font-semibold">Add Ons</h3>
              <p className="text-lg/tight">Additional Bathroom: $75</p>
              <p className="text-lg/tight">Additional Bedrooms: $350</p>
              <p className="text-lg/tight">Office: $250</p>
              <p className="text-lg/tight">Exterior: $150</p>
              <p className="text-lg/tight">
                Additional Living Space: Starting at $600
              </p>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}

export default ServicesDesktop;
