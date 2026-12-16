
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import BlogSection from "../components/BlogSection";
import CTA from "../components/CTA";
import Footer from "../components/Footer";

function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <BlogSection />
        <CTA />
      </main>

      <Footer />
    </>
  );
}

export default Home;
