import About from "@/components/layout/About";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Hero from "@/components/layout/Hero";
import Products from "@/components/layout/Products";
import Services from "@/components/layout/Services";
import Features from "@/components/layout/Features";
import News from "@/components/layout/News";
import Contact from "@/components/layout/Contact";
import FloatingActions from "@/components/layout/FloatingActions";

export default function Home() {
  return (
    <main className="relative">
      <Header />
      <Hero />
      <Features />
      <About />
      <Services />
      <Products />
      <News />
      <Contact />
      <Footer />
      <FloatingActions />
    </main>
  );
}
