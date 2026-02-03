import {
  HomeComponent,
  About,
  Contact,
  Gallery,
  Services,
  Navbar,
  Blurb,
} from "@/components";
import ScrollReveal from "../components/ScrollReveal";

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate">
{/* HOME */}
        <section id="home">
          <ScrollReveal direction="fade">
            <HomeComponent />
          </ScrollReveal>
        </section>
{/* SERVICES */}
        <section id="services" className="scroll-mt-8 md:scroll-mt-15">
          <ScrollReveal direction="left" delay={0.1}>
            <Services />
          </ScrollReveal>
        </section>

{/* ABOUT*/}
        <section id="about" className=" md:scroll-mt-15">
          <ScrollReveal direction="left" delay={0.1}>
            <About />
          </ScrollReveal>
        </section>

{/* BLURB */}
        <section id="blurb" className="">
          <ScrollReveal direction="right" delay={0.2}>
            <Blurb />
          </ScrollReveal>
        </section>

{/* CONTACT */}
        <section id="contact" className="-scroll-mt-1 md:scroll-mt-0">
          <ScrollReveal direction="right" delay={0.2}>
            <Contact />
          </ScrollReveal>
        </section>

        <section id="gallery" className="-scroll-mt-3 md:scroll-mt-6">
          <ScrollReveal direction="fade" delay={0.15}>
            <Gallery />
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}
