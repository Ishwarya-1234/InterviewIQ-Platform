import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/layout/Hero";
import Features from "../../components/layout/Features";
import HowItWorks from "../../components/layout/HowItWorks";
import Stats from "../../components/layout/Stats";
import Testimonials from "../../components/layout/Testimonials";

function Landing() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <Stats />
      <Testimonials />
    </div>
  );
}

export default Landing;
