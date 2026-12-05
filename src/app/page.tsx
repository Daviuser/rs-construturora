import { Header } from "@/components/Header";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Services } from "@/sections/Services";
import { Applications } from "@/sections/Applications";
import { Capacity } from "@/sections/Capacity";
import { Contact } from "@/sections/Contact";
import { Footer } from "@/sections/Footer";

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Applications />
        <Capacity />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
