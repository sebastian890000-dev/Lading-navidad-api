import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Footer from "@/components/Footer";
import Snowfall from "@/components/Snowfall";

export default function Home() {
  return (
    <>
      <Snowfall />
      <div className="relative z-10 flex flex-1 flex-col">
        <Navbar />
        <main className="flex flex-1 items-center">
          <Hero />
        </main>
        <Footer />
      </div>
    </>
  );
}
