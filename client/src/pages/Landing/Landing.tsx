import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/layout/Hero";
import TrustedBy from "../../components/layout/TrustedBy";
import Journey from "../../components/layout/Journey";
import FeatureShowcase from "../../components/layout/FeatureShowcase";
import CommunityPreview from "../../components/layout/CommunityPreview";
import ResumeAnalyzerPreview from "../../components/layout/ResumeAnalyzerPreview";
import MockInterviewPreview from "../../components/layout/MockInterviewPreview";
import CareerRoadmapPreview from "../../components/layout/CareerRoadmapPreview";
import AIAssistantTeaser from "../../components/layout/AIAssistantTeaser";
import InterviewIQScore from "../../components/layout/InterviewIQScore";
import Features from "../../components/layout/Features";
import HowItWorks from "../../components/layout/HowItWorks";
import Stats from "../../components/layout/Stats";
import Testimonials from "../../components/layout/Testimonials";
import CTA from "../../components/layout/CTA";
import Footer from "../../components/layout/Footer";

function Landing() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Navbar />
      <Hero />
      <TrustedBy />
      <Journey />
      <FeatureShowcase />
      <CommunityPreview />
      <ResumeAnalyzerPreview />
      <MockInterviewPreview />
      <CareerRoadmapPreview />
      <AIAssistantTeaser />
      <InterviewIQScore />
      <Features />
      <HowItWorks />
      <Stats />
      <Testimonials />
      <CTA />
      <Footer />
    </div>
  );
}

export default Landing;
