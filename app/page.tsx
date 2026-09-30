import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Services from "@/components/Services";
import Projects from "@/components/Projects";
import GetInTouch from "@/components/GetInTouch";
import Footer from "@/components/Footer";


export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <AboutMe />
      <Services />
      <Projects />
      <GetInTouch />
      <Footer />

    </main>
  );
}
