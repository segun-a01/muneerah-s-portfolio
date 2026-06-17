import React, { useState, useEffect, useRef } from "react";

/* ─── 1. REUSABLE SCROLL ANIMATION WRAPPER ───
   This component detects when a section enters the screen 
   and handles the smooth slide-up fade animation. */
function ScrollReveal({ children }) {
  const [isIntersecting, setIsIntersecting] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        // Set to true when elements enter the screen viewport
        if (entry.isIntersecting) {
          setIsIntersecting(true);
        }
      },
      {
        rootMargin: "0px 0px -100px 0px", // Triggers slightly before the section fully hits the screen
        threshold: 0.1,
      },
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => {
      if (ref.current) {
        observer.unobserve(ref.current);
      }
    };
  }, []);

  return (
    <div
      ref={ref}
      className={`transition-all duration-1000 ease-out transform ${
        isIntersecting
          ? "opacity-100 translate-y-0"
          : "opacity-0 translate-y-12"
      }`}
    >
      {children}
    </div>
  );
}

export default function App() {
  const [formData, setFormData] = useState({
    fullName: "",
    businessName: "",
    contactInfo: "",
    websiteHandle: "",
    industry: "",
    service: "Social Media Management",
    goals: "",
    challenge: "",
    budget: "",
    additionalInfo: "",
  });

  const [activeImage, setActiveImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Client Application Submitted:", formData);
    alert("✨ Thank you! Your application has been submitted safely.");
  };

  const projects = [
    {
      id: 1,
      img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=800&q=80",
      title: "Tech Brand Strategy",
      niche: "Technology & Infrastructure Framework",
    },
    {
      id: 2,
      img: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80",
      title: "FinTech Engagement Architecture",
      niche: "Financial Technology Content Asset",
    },
    {
      id: 3,
      img: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=800&q=80",
      title: "Fashion Strategic Funnel",
      niche: "Premium Apparel Campaign Layout",
    },
    {
      id: 4,
      img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&w=800&q=80",
      title: "Email Marketing Matrix",
      niche: "Audience Retention Analytics",
    },
  ];

  return (
    <div className="min-h-screen bg-[#f4f4f5] text-neutral-900 font-sans antialiased selection:bg-neutral-950 selection:text-white scroll-smooth">
      {/* ─── STICKY HEADER ─── */}
      <header className="sticky top-0 z-50 bg-[#f4f4f5]/80 backdrop-blur-md border-b border-zinc-200/60">
        <div className="max-w-5xl mx-auto px-6 h-20 flex items-center justify-between">
          <a
            href="#"
            className="font-black tracking-tight text-lg uppercase group"
          >
            Muniroh Sobanke
            <span className="block h-0.5 bg-neutral-950 scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300"></span>
          </a>

          <nav className="hidden md:flex items-center space-x-8 text-xs uppercase tracking-widest font-bold text-neutral-500">
            <a
              href="#about"
              className="hover:text-neutral-950 transition-colors"
            >
              About
            </a>
            <a
              href="#services"
              className="hover:text-neutral-950 transition-colors"
            >
              Services
            </a>
            <a
              href="#work"
              className="hover:text-neutral-950 transition-colors"
            >
              Our Work
            </a>
            <a
              href="#experience"
              className="hover:text-neutral-950 transition-colors"
            >
              Experience
            </a>
          </nav>

          <a
            href="#contact"
            className="bg-neutral-950 text-white text-xs uppercase tracking-widest font-bold px-5 py-3 hover:bg-neutral-800 transition-all shadow-sm rounded-sm"
          >
            Work With Me
          </a>
        </div>
      </header>

      {/* ─── HERO / ABOUT ME SECTION ─── */}
      <section
        id="about"
        className="max-w-5xl mx-auto px-6 pt-16 md:pt-28 pb-20"
      >
        <ScrollReveal>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-4">
              <span className="text-xs uppercase tracking-widest font-extrabold text-neutral-400 block mb-3">
                // PORTFOLIO
              </span>
              <h1 className="text-4xl md:text-5xl font-black tracking-tight text-neutral-950 uppercase leading-none">
                About Me
              </h1>
            </div>

            <div className="lg:col-span-8 space-y-6 text-neutral-700 text-base md:text-lg leading-relaxed">
              <p className="text-neutral-950 font-semibold text-lg md:text-xl leading-snug">
                I'm a Social media marketing manager specializing in content
                strategy, email marketing, and paid advertising.
              </p>
              <p>
                My digital marketing journey began in 2023 with email marketing.
                Over time, I expanded into paid advertising, social media
                management, and content strategy, helping brands build stronger
                online visibility and connect with the right audience.
              </p>
              <p>
                I've worked with brands across the tech and fintech industries,
                contributing to content planning, audience engagement, lead
                generation, and marketing campaigns.
              </p>
              <p className="border-l-2 border-neutral-950 pl-4 text-neutral-950 font-medium italic py-1">
                Today, I focus on helping fashion brands create strategic
                content, build engaged communities, and turn attention into
                business opportunities.
              </p>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── SERVICES SECTION ─── */}
      <section
        id="services"
        className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-200"
      >
        <ScrollReveal>
          <div className="mb-12">
            <span className="text-xs uppercase tracking-widest font-extrabold text-neutral-400 block mb-2">
              // CAPABILITIES
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-950">
              Services
            </h2>
          </div>

          <div className="space-y-6">
            {/* 1. Social Media Management */}
            <div className="bg-white border border-zinc-200 rounded-2xl p-8 transition-all duration-300 hover:shadow-md group">
              <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-6">
                <div className="max-w-2xl">
                  <span className="text-xs font-mono font-bold text-neutral-400 block mb-2">
                    01 / SERVICE
                  </span>
                  <h3 className="text-xl font-black uppercase text-neutral-950 tracking-tight mb-3">
                    Social Media Management
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed">
                    Managing your social media goes beyond posting content. It
                    requires understanding your audience, creating a clear
                    strategy, and ensuring every piece of content supports your
                    business goals. This service includes:
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 pt-4 border-t border-zinc-100 text-xs font-bold text-neutral-700">
                {[
                  "Content strategy",
                  "Content planning",
                  "Content calendar creation",
                  "Caption writing",
                  "Competitor analysis",
                  "Social listening",
                  "Audience engagement strategy",
                  "Performance reviews and recommendations",
                ].map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center space-x-2 group-hover:translate-x-0.5 transition-transform"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-neutral-950 opacity-40"></span>
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* 2. Email Marketing & 3. Paid Advertising Container Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Email Marketing */}
              <div className="bg-white border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-md">
                <div>
                  <span className="text-xs font-mono font-bold text-neutral-400 block mb-2">
                    02 / SERVICE
                  </span>
                  <h3 className="text-lg font-black uppercase text-neutral-950 tracking-tight mb-3">
                    Email Marketing
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                    While social media helps people discover your brand, email
                    helps you build lasting relationships with them. This
                    service includes: Email campaign creation, newsletter
                    management, customer retention campaigns, Lead nurturing
                    sequences, email performance optimization.
                  </p>
                </div>
                <div className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 pt-4 border-t border-zinc-100">
                  Direct Conversion Channel
                </div>
              </div>

              {/* Paid Advertising */}
              <div className="bg-white border border-zinc-200 rounded-2xl p-8 flex flex-col justify-between transition-all duration-300 hover:shadow-md">
                <div>
                  <span className="text-xs font-mono font-bold text-neutral-400 block mb-2">
                    03 / SERVICE
                  </span>
                  <h3 className="text-lg font-black uppercase text-neutral-950 tracking-tight mb-3">
                    Paid Advertising
                  </h3>
                  <p className="text-neutral-600 text-sm leading-relaxed mb-6">
                    To scale up and reach the right audience, generate quality
                    leads through carefully planned advertising campaigns. This
                    service includes: Campaign planning, audience targeting, Ad
                    management, campaign optimization, performance tracking and
                    reporting.
                  </p>
                </div>
                <div className="text-[10px] uppercase font-mono tracking-wider text-neutral-400 pt-4 border-t border-zinc-100">
                  Targeted Paid Scaling
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── SCREENSHOT GALLERY SECTION ─── */}
      <section
        id="work"
        className="max-w-5xl mx-auto px-6 py-20 border-t border-zinc-200"
      >
        <ScrollReveal>
          <div className="mb-12">
            <span className="text-xs uppercase tracking-widest font-extrabold text-neutral-400 block mb-2">
              // VISUAL PROOF
            </span>
            <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-950">
              Project Showcase
            </h2>
            <p className="text-xs text-neutral-500 mt-2">
              Click on any brand landscape asset below to view the execution
              layer up close.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
            {projects.map((project) => (
              <div
                key={project.id}
                onClick={() => setActiveImage(project.img)}
                className="group cursor-pointer bg-white border border-zinc-200 rounded-2xl p-4 transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
              >
                <div className="overflow-hidden rounded-xl bg-zinc-100 aspect-video mb-4 relative border border-zinc-200/60">
                  <img
                    src={project.img}
                    alt={project.title}
                    className="w-full h-full object-cover transform scale-100 transition-transform duration-500 group-hover:scale-103"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-neutral-950/0 group-hover:bg-neutral-950/40 transition-all flex items-center justify-center backdrop-blur-0 group-hover:backdrop-blur-xs">
                    <span className="bg-white text-neutral-950 text-[10px] font-black uppercase tracking-widest px-4 py-2 rounded-full opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all shadow-md">
                      Expand Artifact 🔍
                    </span>
                  </div>
                </div>
                <div className="px-1">
                  <h3 className="text-sm font-black uppercase tracking-tight text-neutral-950">
                    {project.title}
                  </h3>
                  <p className="text-[11px] font-mono text-neutral-400 uppercase tracking-wider mt-0.5">
                    {project.niche}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </ScrollReveal>
      </section>

      {/* ─── ECOSYSTEM EXPERTISE SECTION ─── */}
      <section
        id="experience"
        className="bg-neutral-950 text-white py-20 rounded-t-[2rem]"
      >
        <ScrollReveal>
          <div className="max-w-5xl mx-auto px-6">
            <div className="mb-12">
              <span className="text-xs uppercase tracking-widest font-extrabold text-zinc-500 block mb-2">
                // PROOF ARCHIVE
              </span>
              <h2 className="text-3xl font-black uppercase tracking-tight">
                Ecosystem Expertise
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-4">
                <p className="text-zinc-300 text-base md:text-xl leading-relaxed font-medium">
                  I've had the opportunity to work with fast-growing brands
                  across the Technology and FinTech industries.
                </p>
                <p className="text-zinc-500 text-sm leading-relaxed">
                  Driving visibility for complex digital architectures requires
                  clear storytelling. From converting active users for
                  decentralized fintech platforms to building community
                  engagement for technical infrastructure layers, my marketing
                  execution is focused on metric-driven results.
                </p>
              </div>

              <div className="lg:col-span-6 w-full grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors">
                  <div className="text-2xl mb-2">📍</div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-1">
                    Core Focus
                  </h4>
                  <p className="text-sm font-bold text-white">
                    Tech & FinTech Ecosystem
                  </p>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors">
                  <div className="text-2xl mb-2">⚡</div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-1">
                    Strategy
                  </h4>
                  <p className="text-sm font-bold text-white">
                    B2B Content Funnels
                  </p>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors">
                  <div className="text-2xl mb-2">📈</div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-1">
                    Execution
                  </h4>
                  <p className="text-sm font-bold text-white">
                    Lead Generation Matrix
                  </p>
                </div>

                <div className="bg-zinc-900 border border-zinc-800 p-6 rounded-2xl hover:border-zinc-700 transition-colors">
                  <div className="text-2xl mb-2">✨</div>
                  <h4 className="text-xs uppercase tracking-widest font-bold text-zinc-400 mb-1">
                    Targeting
                  </h4>
                  <p className="text-sm font-bold text-white">
                    Audience Retention Flows
                  </p>
                </div>
              </div>
            </div>
          </div>
        </ScrollReveal>
      </section>

      {/* ─── WORK WITH ME ONBOARDING SYSTEM ─── */}
      <section id="contact" className="max-w-3xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <span className="text-xs uppercase tracking-widest font-extrabold text-neutral-400 block mb-2">
            // CONNECT
          </span>
          <h2 className="text-3xl font-black uppercase tracking-tight text-neutral-950 mb-3">
            Work With Me
          </h2>
          <p className="text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
            Interested in working together? Complete the form below to receive
            the support your business needs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="bg-white border border-zinc-200 rounded-2xl p-6 md:p-10 space-y-6 shadow-sm"
        >
          <span className="text-xs uppercase tracking-wider font-mono font-bold text-neutral-400 block border-b border-zinc-100 pb-3">
            Client application form
          </span>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                Full Name
              </label>
              <input
                type="text"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, fullName: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                Business Name
              </label>
              <input
                type="text"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, businessName: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                Email Address/Phone number
              </label>
              <input
                type="text"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, contactInfo: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                Website or Social Media Handle
              </label>
              <input
                type="text"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, websiteHandle: e.target.value })
                }
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                What industry are you in?
              </label>
              <input
                type="text"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, industry: e.target.value })
                }
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                Which service are you interested in?
              </label>
              <select
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 transition-colors cursor-pointer"
                onChange={(e) =>
                  setFormData({ ...formData, service: e.target.value })
                }
              >
                <option>Social Media Management</option>
                <option>Email Marketing</option>
                <option>Paid Advertising</option>
                <option>Multiple Services</option>
              </select>
            </div>
          </div>

          <div className="space-y-5 pt-4 border-t border-zinc-100">
            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                What are your current marketing goals?
              </label>
              <textarea
                rows="3"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg p-4 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 resize-none transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, goals: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                What is your biggest marketing challenge right now?
              </label>
              <textarea
                rows="3"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg p-4 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 resize-none transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, challenge: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                What is your estimated monthly marketing budget?
              </label>
              <input
                type="text"
                required
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, budget: e.target.value })
                }
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-neutral-700 uppercase tracking-wider mb-2">
                Is there anything else you'd like me to know about your
                business?
              </label>
              <textarea
                rows="3"
                className="w-full bg-[#f4f4f5] border border-zinc-200 rounded-lg p-4 text-sm focus:outline-none focus:bg-white focus:border-neutral-950 resize-none transition-colors"
                onChange={(e) =>
                  setFormData({ ...formData, additionalInfo: e.target.value })
                }
              />
            </div>
          </div>

          <button
            type="submit"
            className="w-full bg-neutral-950 text-white font-bold text-xs uppercase tracking-widest py-4 rounded-xl hover:bg-neutral-900 transition-all transform active:scale-[0.99] cursor-pointer shadow-sm"
          >
            Submit Application
          </button>
        </form>
      </section>

      {/* ─── LIGHTBOX OVERLAY ─── */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-neutral-950/95 backdrop-blur-sm flex items-center justify-center p-4 cursor-zoom-out transition-all duration-300"
          onClick={() => setActiveImage(null)}
        >
          <div className="absolute top-6 right-6 text-white font-bold tracking-widest text-xs uppercase bg-white/10 px-4 py-2 rounded-full hover:bg-white/20 transition-all">
            Close ✕
          </div>
          <img
            src={activeImage}
            alt="Expanded Project View"
            className="max-w-full max-h-[85vh] rounded-xl object-contain shadow-2xl border border-white/10"
          />
        </div>
      )}

      {/* ─── FOOTER ─── */}
      <footer className="bg-neutral-950 text-zinc-500 py-16 text-xs border-t border-zinc-900 text-center">
        <div className="max-w-5xl mx-auto px-6 space-y-6">
          <div className="flex justify-center space-x-8 font-black uppercase tracking-widest text-zinc-400">
            <a
              href="https://www.linkedin.com/in/muniroh-sobanke"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              LinkedIn
            </a>
            <a
              href="https://instagram.com/mmunirohh_"
              target="_blank"
              rel="noreferrer"
              className="hover:text-white transition-colors"
            >
              Instagram
            </a>
          </div>
          <p className="text-zinc-600 font-medium">
            © {new Date().getFullYear()} Muniroh Sobanke. Built for performance.
          </p>
        </div>
      </footer>
    </div>
  );
}
