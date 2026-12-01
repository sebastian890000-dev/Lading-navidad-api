import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SantaGlobe from "@/components/SantaGlobe";
import Traditions from "@/components/Traditions";
import Recipes from "@/components/Recipes";
import Footer from "@/components/Footer";
import Snowfall from "@/components/Snowfall";

export default function Home() {
  return (
    <>
      <Snowfall />
      <div className="relative z-10 flex flex-1 flex-col">
        <Navbar />
        <main className="flex-1">
          <Hero />
          <SantaGlobe />
          <Traditions />
          <Recipes />
        </main>
        <Footer />
      </div>
    </>
  );
}
