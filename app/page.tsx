import Hero from "@/components/Hero";
import AboutMe from "@/components/AboutMe";
import Services from "@/components/Services";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <AboutMe />
      <Services />
    </main>
  );
}
