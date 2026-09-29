import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <AboutMe />
      <Services />
      <Projects />
      <Contact />
      <Footer />

    </main>
  );
}
