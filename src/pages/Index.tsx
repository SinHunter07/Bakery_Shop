import { Navbar } from "@/components/bakery/Navbar";
import { Hero } from "@/components/bakery/Hero";
import { About } from "@/components/bakery/About";
import { Menu } from "@/components/bakery/Menu";
import { Owner } from "@/components/bakery/Owner";
import { Contact } from "@/components/bakery/Contact";
import { Footer } from "@/components/bakery/Footer";
import { SplashScreen } from "@/components/bakery/SplashScreen";
import { useEffect } from "react";

const Index = () => {
  useEffect(() => {
    document.title = "Tahanang Tamis — Homemade Filipino Bakery, Baked Fresh Daily";
    const meta = document.querySelector('meta[name="description"]') || (() => {
      const m = document.createElement("meta");
      m.setAttribute("name", "description");
      document.head.appendChild(m);
      return m;
    })();
    meta.setAttribute("content", "Tahanang Tamis is a homemade Filipino bakery by Andrea Serena Mariano (Dambie), crafting cakes, breads and pastries from scratch every morning.");
  }, []);

  return (
    <main className="min-h-screen bg-background">
      <SplashScreen />
      <Navbar />
      <Hero />
      <About />
      <Menu />
      <Owner />
      <Contact />
      <Footer />
    </main>
  );
};

export default Index;
