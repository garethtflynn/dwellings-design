import {
  HomeComponent,
  About,
  Contact,
  Gallery,
  Services,
  Navbar,
  Blurb,
} from "@/components";
import ScrollReveal from '../components/ScrollReveal'

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="min-h-screen bg-slate pt-16">
        <section id="home">
          <ScrollReveal direction="fade">
            <HomeComponent />
          </ScrollReveal>
        </section>
        
        <section id="services" className="scroll-mt-24">
          <ScrollReveal direction="left" delay={0.1}>
            <Services />
          </ScrollReveal>
        </section>
        
        <section id="blurb" className="scroll-mt-24">
          <ScrollReveal direction="right" delay={0.2}>
            <Blurb />
          </ScrollReveal>
        </section>
        
        <section id="about" className="scroll-mt-24">
          <ScrollReveal direction="left" delay={0.1}>
            <About />
          </ScrollReveal>
        </section>
        
        <section id="contact" className="scroll-mt-24">
          <ScrollReveal direction="right" delay={0.2}>
            <Contact />
          </ScrollReveal>
        </section>
        
        <section id="gallery" className="scroll-mt-24">
          <ScrollReveal direction="fade" delay={0.15}>
            <Gallery />
          </ScrollReveal>
        </section>
      </div>
    </>
  );
}
