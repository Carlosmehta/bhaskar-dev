import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import PaperFilters from "@/components/PaperFilters";

export default function Home() {
  return (
    <>
      <PaperFilters />
      <CustomCursor />
      <Navbar />

      <main className="flex-1">
        <Hero />
      </main>
    </>
  );
}
