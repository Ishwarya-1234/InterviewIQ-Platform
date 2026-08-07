import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const base = path.join(__dirname, "src", "components", "layout");

function writeFile(filePath, content) {
  const fullPath = path.join(base, filePath);
  fs.writeFileSync(fullPath, content, "utf-8");
  const lines = content.split("\n");
  const divOpens = (content.match(/<div/g) || []).length;
  const divCloses = (content.match(/<\/div>/g) || []).length;
  const headerOpens = (content.match(/<header/g) || []).length;
  const headerCloses = (content.match(/<\/header>/g) || []).length;
  const footerOpens = (content.match(/<footer/g) || []).length;
  const footerCloses = (content.match(/<\/footer>/g) || []).length;
  const sectionOpens = (content.match(/<section/g) || []).length;
  const sectionCloses = (content.match(/<\/section>/g) || []).length;
  console.log(
    `${filePath} (${lines.length} lines): <div> ${divOpens}/${divCloses}, <header> ${headerOpens}/${headerCloses}, <footer> ${footerOpens}/${footerCloses}, <section> ${sectionOpens}/${sectionCloses}`,
  );
  if (divOpens !== divCloses)
    console.log(`  ❌ <div> MISMATCH: ${divOpens} opens, ${divCloses} closes`);
  if (headerOpens !== headerCloses) console.log(`  ❌ <header> MISMATCH`);
  if (footerOpens !== footerCloses) console.log(`  ❌ <footer> MISMATCH`);
  if (sectionOpens !== sectionCloses) console.log(`  ❌ <section> MISMATCH`);
}

// ─── Navbar.tsx ───────────────────────────────────────────────
const navbar = `import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Button from "../ui/Button";

const navLinks = [
  { label: "Features", href: "#features" },
  { label: "How It Works", href: "#how-it-works" },
  { label: "Testimonials", href: "#testimonials" },
];

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={[scrolled ? "bg-slate-900/80 backdrop-blur-xl border-b border-white/10 shadow-lg shadow-black/10" : "bg-transparent", "fixed top-0 left-0 right-0 z-50 transition-all duration-300"].join(" ")}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 sm:px-8 h-16">
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center">
            <span className="text-white font-bold text-sm">IQ</span>
          </div>
          <span className="text-xl font-bold text-white group-hover:text-accent-400 transition-colors">InterviewIQ</span>
        </Link>
        <nav className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <a key={link.href} href={link.href} className="text-sm font-medium text-text-secondary hover:text-text-primary transition-colors">{link.label}</a>
          ))}
        </nav>
        <div className="hidden md:flex items-center gap-3">
          <Link to="/login"><Button variant="ghost" size="sm">Sign In</Button></Link>
          <Link to="/register"><Button variant="primary" size="sm">Get Started</Button></Link>
        </div>
        <button type="button" onClick={() => setMobileOpen((prev) => !prev)} className="md:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/5 transition" aria-label={mobileOpen ? "Close menu" : "Open menu"}>
          {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>
      {mobileOpen && (
        <div className="md:hidden border-t border-white/10 bg-slate-900/95 backdrop-blur-xl">
          <div className="px-6 py-4 space-y-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileOpen(false)} className="block text-sm font-medium text-text-secondary hover:text-text-primary transition-colors py-2">{link.label}</a>
            ))}
            <div className="pt-3 border-t border-white/5 flex flex-col gap-2">
              <Link to="/login" onClick={() => setMobileOpen(false)}><Button variant="ghost" size="md" className="w-full">Sign In</Button></Link>
              <Link to="/register" onClick={() => setMobileOpen(false)}><Button variant="primary" size="md" className="w-full">Get Started</Button></Link>
            </div>
        </div>
      )}
    </header>
  );
}

export default Navbar;
`;

// ─── Footer.tsx ───────────────────────────────────────────────
const footer = `import { Link } from "react-router-dom";

function SocialIcon({ type }: { type: string }) {
  if (type === "github") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
      </svg>
    );
  }
  if (type === "twitter") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }
  if (type === "linkedin") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }
  if (type === "mail") {
    return (
      <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
        <rect width="20" height="16" x="2" y="4" rx="2" />
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7" />
      </svg>
    );
  }
  return null;
}

const footerLinks = {
  product: [
    { label: "Features", href: "#features" },
    { label: "How It Works", href: "#how-it-works" },
    { label: "Testimonials", href: "#testimonials" },
    { label: "Pricing", href: "#" },
  ],
  resources: [
    { label: "Documentation", href: "#" },
    { label: "API Reference", href: "#" },
    { label: "Blog", href: "#" },
    { label: "Community", href: "#" },
  ],
  company: [
    { label: "About", href: "#" },
    { label: "Careers", href: "#" },
    { label: "Privacy", href: "#" },
    { label: "Terms", href: "#" },
  ],
};

const socialLinks = [
  { type: "github", href: "#", label: "GitHub" },
  { type: "twitter", href: "#", label: "Twitter" },
  { type: "linkedin", href: "#", label: "LinkedIn" },
  { type: "mail", href: "#", label: "Email" },
];

function Footer() {
  return (
    <footer className="border-t border-white/10 bg-slate-900/50">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="col-span-2 md:col-span-1">
            <Link to="/" className="text-xl font-bold text-accent-400 hover:text-accent-300 transition-colors">InterviewIQ</Link>
            <p className="mt-3 text-body-sm text-text-secondary leading-relaxed">AI-powered career coaching platform helping software engineers land their dream jobs.</p>
            <div className="flex items-center gap-3 mt-6">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="w-8 h-8 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 flex items-center justify-center text-slate-400 hover:text-accent-400 transition-all">
                  <SocialIcon type={social.type} />
                </a>
              ))}
            </div>
          <div>
            <h4 className="text-body-sm font-semibold text-text-primary mb-4">Product</h4>
            <ul className="space-y-3">
              {footerLinks.product.map((link) => (
                <li key={link.label}><a href={link.href} className="text-body-sm text-text-secondary hover:text-text-primary transition-colors">{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-body-sm font-semibold text-text-primary mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.label}><a href={link.href} className="text-body-sm text-text-secondary hover:text-text-primary transition-colors">{link.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="text-body-sm font-semibold text-text-primary mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.label}><a href={link.href} className="text-body-sm text-text-secondary hover:text-text-primary transition-colors">{link.label}</a></li>
              ))}
            </ul>
          </div>
        <div className="mt-12 pt-8 border-t border-white/5 text-center">
          <p className="text-caption text-text-tertiary">&copy; {new Date().getFullYear()} InterviewIQ. All rights reserved.</p>
        </div>
    </footer>
  );
}

export default Footer;
`;

// ─── Testimonials.tsx ─────────────────────────────────────────
const testimonials = `import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonialsArr = [
  {
    name: "Rahul Sharma",
    role: "Software Engineer @ Amazon",
    review: "InterviewIQ helped me prepare for my interviews with realistic AI mock sessions. I received an offer in just 2 months!",
    initials: "RS",
  },
  {
    name: "Priya Nair",
    role: "SDE @ Microsoft",
    review: "The resume analyzer and company-specific questions were incredibly useful. The platform feels like having a personal mentor.",
    initials: "PN",
  },
  {
    name: "Arjun Patel",
    role: "Frontend Developer @ Flipkart",
    review: "The AI feedback improved my communication and confidence before my interviews. Highly recommended for anyone preparing for tech roles.",
    initials: "AP",
  },
];

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const itemVariants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

function Testimonials() {
  return (
    <section id="testimonials" className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <div className="text-center mb-16">
        <h2 className="text-heading-2 sm:text-heading-1 font-bold text-text-primary">What Our Users Say</h2>
        <p className="mt-4 text-body text-text-secondary max-w-2xl mx-auto">Thousands of students trust InterviewIQ to prepare for their dream jobs.</p>
      </div>
      <motion.div variants={containerVariants} initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-80px" }} className="grid md:grid-cols-3 gap-6">
        {testimonialsArr.map((item, index) => (
          <motion.div key={index} variants={itemVariants} className="bg-slate-900 rounded-2xl p-6 border border-white/10 hover:border-accent-500/30 hover:-translate-y-1 transition-all duration-300">
            <div className="flex gap-1 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" aria-hidden="true" />
              ))}
            </div>
            <p className="text-body-sm text-text-secondary leading-relaxed mb-6 italic">&ldquo;{item.review}&rdquo;</p>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-500 to-purple-600 flex items-center justify-center text-white text-sm font-semibold">{item.initials}</div>
              <div>
                <h3 className="text-body-sm font-semibold text-text-primary">{item.name}</h3>
                <p className="text-caption text-accent-400">{item.role}</p>
              </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
}

export default Testimonials;
`;

// ─── CTA.tsx ──────────────────────────────────────────────────
const cta = `import { motion } from "framer-motion";
import { ArrowRight, Sparkles } from "lucide-react";
import Button from "../ui/Button";

function CTA() {
  return (
    <section className="max-w-7xl mx-auto px-6 sm:px-8 py-24">
      <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5, ease: "easeOut" }} className="relative rounded-2xl overflow-hidden bg-gradient-to-br from-accent-600 via-purple-600 to-pink-600 p-8 sm:p-12 md:p-16 text-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(255,255,255,0.15)_0%,transparent_60%)] pointer-events-none" />
        <div className="relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/10 border border-white/20 px-4 py-1.5 rounded-full text-sm font-medium text-white mb-6">
            <Sparkles className="w-4 h-4" />
            <span>Ready to level up?</span>
          </div>
          <h2 className="text-heading-2 sm:text-heading-1 font-bold text-white max-w-2xl mx-auto">Ready to Land Your Dream Job?</h2>
          <p className="mt-4 text-body text-white/80 max-w-xl mx-auto">Join thousands of students who have transformed their careers with InterviewIQ. Start your journey today.</p>
          <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
            <a href="/register"><Button variant="primary" size="lg" className="bg-white text-accent-700 hover:bg-white/90" icon={<ArrowRight className="w-5 h-5" />} iconPosition="right">Get Started Free</Button></a>
            <a href="#features"><Button variant="ghost" size="lg" className="text-white border border-white/20 hover:bg-white/10">Learn More</Button></a>
          </div>
      </motion.div>
    </section>
  );
}

export default CTA;
`;

// ─── Landing.tsx ──────────────────────────────────────────────
const landing = `import Navbar from "../../components/layout/Navbar";
import Hero from "../../components/layout/Hero";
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
`;

// Write all files
writeFile("Navbar.tsx", navbar);
writeFile("Footer.tsx", footer);
writeFile("Testimonials.tsx", testimonials);
writeFile("CTA.tsx", cta);

const landingPath = path.join(
  __dirname,
  "src",
  "pages",
  "Landing",
  "Landing.tsx",
);
fs.writeFileSync(landingPath, landing, "utf-8");
console.log(`Landing.tsx written`);
