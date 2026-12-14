import { Contact, Crisis, Education, Experience, Footer, Hero, Navigation, Strengths, TechEdge } from "@/components";

export default function Home() {
  return (
    <>
      <Navigation />
      <main>
        <Hero />
        <Strengths />
        <Crisis />
        <Experience />
        <TechEdge />
        <Education />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
