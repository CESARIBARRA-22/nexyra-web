import Navbar from "../components/Navbar";
import Hero from "../sections/Hero";
import Services from "../sections/Services";
import Diferencial from "../sections/Diferencial";
import CTA from "../sections/CTA";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Services />
      <Diferencial />
      <CTA />
    </main>
  );
}
