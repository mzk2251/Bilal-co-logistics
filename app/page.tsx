
"use client";
import React, { useState, useEffect, useRef } from 'react';
import { sendEmailAction } from './sendEmail';
import { motion, useScroll, useMotionValueEvent, useTransform, AnimatePresence, useSpring, useInView } from 'framer-motion';
import { 
  Truck, Globe, Shield, ChevronRight, Phone, Mail, MapPin, 
  CheckCircle, Users, Briefcase, Award, Zap, Ship, Quote, History, Menu, X, Snowflake 
} from 'lucide-react';

// --- HELPER: NUMBER COUNTER COMPONENT ---
function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-50px" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const spring = useSpring(0, { stiffness: 45, damping: 20 });
  const displayValue = useTransform(spring, (current) => 
    Math.round(current).toLocaleString() + suffix
  );

  useEffect(() => {
    if (isInView) spring.set(value);
  }, [isInView, spring, value]);
  

  return <motion.span ref={ref}>{displayValue}</motion.span>;
}

export default function BilalCoRestoredMaster() {
  const [hidden, setHidden] = useState(false);
  const [isHubOpen, setIsHubOpen] = useState(false);
 const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const formData = new FormData(form);

    try {
      const result = await sendEmailAction(formData);
      if (result.success) {
        alert("Inquiry Sent to Bilal & Co Server!");
        form.reset();
      } else {
        alert("Email error. Please try WhatsApp.");
      }
    } catch (error) {
      alert("Connection issue.");
    }
  };
  const { scrollY, scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    if (latest <= 80) { setHidden(false); } 
    else { setHidden(true); }
  });

  const sections = [
    { name: 'Home', id: 'home' }, { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' }, { name: 'Freight', id: 'logistics' },
    { name: 'Impact', id: 'stats' }, { name: 'Founder', id: 'founder' }, { name: 'Contact', id: 'contact' }
  ];

  const scrollToIndex = (id: string) => {
    const element = document.getElementById(id);
    if (element) { element.scrollIntoView({ behavior: 'smooth' }); }
    setIsHubOpen(false);
  };

  const clientLogos: Array<{ name: string; img: string }> = [
    { name: "National Logistics Corp (NLC)", img: "/logo-nlc.png" },
    { name: "Louis Dreyfus Company (LDC)", img: "/logo-ldc.png" },
    { name: "Hellmann Worldwide Logistics", img: "/logo-hellman.png" },
    { name: "Indus Dyeing & Mfg LTD", img: "/logo-indus.png" },
    { name: "Indus Lyallpur LTD", img: "/logo-indus-lyallpur.png" },
    { name: "Nagina Group", img: "/logo-nagina.png" },
    { name: "Moiz Textile Mills Ltd", img: "/logo-moiz.png" },
    { name: "Samira Fabrics (Pvt) Limited", img: "/logo-samira.png" },
    { name: "Colony Textile Mills", img: "/logo-colony.png" },
    { name: "Nissar Spinning Mills", img: "/logo-nissar.png" },
    { name: "AA Spinning Mills", img: "/logo-aa.png" },
    { name: "J.K Spinning Mills", img: "/logo-jk.png" },
    { name: "Ahmed Oriental Textile Mills Ltd", img: "/logo-ahmed.png" },
    { name: "H.A. Haq Spinning Mills", img: "/logo-ha-haq.png" },
    { name: "Multan Super Feed", img: "/logo-multan-feed.png" },
    { name: "Local Government AJ&K", img: "/logo-ajk.png" },
    { name: "K.B. Exports (Private) Limited", img: "/logo-kb-exports.png" },
    { name: "Bain Medical", img: "/logo-bain.png" },
    { name: "Al-Zamin", img: "/logo-alzamin.png" },
    { name: "Naveena", img: "/logo-naveena.png" },
    { name: "AFAQ", img: "/logo-afaq.png" },
    { name: "Prosperity Textile", img: "/logo-prosperity.png" },
    { name: "Umar Spinning", img: "/logo-umar.png" },
    { name: "Pak Vinyl", img: "/logo-pak-vinyl.png" },
    { name: "Sunrays Textile Mills", img: "/logo-sunrays.png" }
  ];
  
  return (
    <div id="home" className="min-h-screen bg-white font-sans text-slate-900 selection:bg-red-600 selection:text-white antialiased overflow-x-hidden">
      
      {/* 1. TOP NAVIGATION */}
      <AnimatePresence>
        {!hidden && (
          <motion.nav 
            initial={{ opacity: 0, y: -100 }} 
            animate={{ opacity: 1, y: 0 }} 
            exit={{ opacity: 0, y: -100 }} 
            className="fixed top-0 left-0 w-full z-[100] bg-[#001F3F] py-6 shadow-2xl"
          >
            <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
              <div className="flex items-center gap-4 text-white">
                <div className="bg-white p-1 rounded shadow-sm">
                  <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
                </div>
                <h1 className="text-xl font-black tracking-tight uppercase">BILAL & CO</h1>
              </div>
              <div className="hidden md:flex gap-8 items-center text-[10px] font-medium uppercase tracking-widest text-white/80">
                {sections.slice(1, 4).map((sec) => (
                  <button key={sec.id} onClick={() => scrollToIndex(sec.id)} className="hover:text-red-500 transition-colors uppercase">{sec.name}</button>
                ))}
                <button onClick={() => scrollToIndex('contact')} className="bg-red-600 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase shadow-lg shadow-red-600/20 active:scale-95 transition-all hover:bg-red-700">Get Quote</button>
              </div>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>

      {/* 2. SMART HUB */}
      <div className="fixed bottom-8 right-8 z-[110] flex flex-col items-end gap-4">
        <AnimatePresence>
          {isHubOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }} 
              animate={{ opacity: 1, scale: 1, y: 0 }} 
              exit={{ opacity: 0, scale: 0.8, y: 20 }} 
              className="bg-[#001F3F] border border-white/10 p-4 rounded-[2rem] shadow-3xl mb-2 flex flex-col gap-1 min-w-[160px] backdrop-blur-xl"
            >
              {sections.map((sec) => (
                <button key={sec.id} onClick={() => scrollToIndex(sec.id)} className="text-white/70 hover:text-red-500 text-[10px] font-medium uppercase tracking-widest p-3 text-right transition-colors border-b border-white/5 last:border-0">{sec.name}</button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
        <button 
          onClick={() => setIsHubOpen(!isHubOpen)} 
          className="relative h-16 w-16 bg-[#001F3F] rounded-full flex items-center justify-center text-white shadow-2xl border border-white/10 overflow-hidden group active:scale-90 transition-transform"
        >
          <svg className="absolute inset-0 h-full w-full -rotate-90 pointer-events-none">
            <motion.circle cx="32" cy="32" r="30" fill="transparent" stroke="rgba(220, 38, 38, 0.2)" strokeWidth="4" />
            <motion.circle 
              cx="32" cy="32" r="30" 
              fill="transparent" 
              stroke="#DC2626" 
              strokeWidth="4" 
              strokeDasharray="188.5" 
              style={{ strokeDashoffset: useTransform(scrollYProgress, [0, 1], [188.5, 0]) }} 
            />
          </svg>
          <div className="relative z-10 group-hover:scale-110 transition-transform">
            {isHubOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </button>
      </div>

{/* 3. HARD RESET HERO SECTION */}
      <header id="home" className="relative h-screen w-full flex items-center bg-[#001F3F] m-0 p-0 overflow-hidden">
        
        {/* Force Image to be the bottom-most layer with zero margins */}
        <img 
          src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" 
          className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 z-0" 
          alt="Truck" 
        />

        {/* Content Container */}
        <div className="relative z-10 w-full max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center pt-20">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            transition={{ duration: 0.8 }}
          >
            <span className="bg-red-600 text-white text-[9px] font-black px-3 py-1 rounded mb-6 inline-block uppercase tracking-[0.3em]">
              Established 2008
            </span>
            <h2 className="text-6xl md:text-8xl font-black text-white leading-[1.1] mb-10 tracking-tighter uppercase text-left">
              Moving <br/> 
              <span className="text-red-600 italic">Pakistan</span> <br/> 
              Forward
            </h2>
            <button 
              onClick={() => scrollToIndex('contact')} 
              className="bg-red-600 text-white px-10 py-4 rounded-xl font-black uppercase text-xs flex items-center gap-3 shadow-2xl active:scale-95 transition-transform"
            >
              Start Your Journey <ChevronRight size={18} />
            </button>
          </motion.div>
        </div>
      </header>

      {/* 4. FAST MOVING LINE 1 */}
      <div className="relative h-[6px] bg-slate-100 overflow-hidden">
        <motion.div animate={{ x: ["-100vw", "100vw"] }} transition={{ duration: 4, repeat: Infinity, ease: "linear" }} className="h-full w-[30%] bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)]" />
      </div>

      {/* 5. ABOUT SECTION */}
      <section id="about" className="py-32 bg-white relative text-left">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-2 text-left"><History size={16} className="text-red-600" /><span className="text-red-600 font-black text-[10px] uppercase tracking-[0.3em]">Since 2008</span></div>
            <h2 className="text-5xl md:text-[64px] font-black text-[#001F3F] leading-[1.1] tracking-tighter uppercase text-left">Reliable nationwide <br/> <span className="text-red-600">Land Transport.</span></h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-xl font-light">Trusted nationwide logistics partner specializing in reliable cargo and freight movement via land since 2008.</p>
          </div>
          <div className="bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative text-left">
             <h4 className="text-xl font-black text-[#001F3F] uppercase tracking-widest mb-8">Our Commitment</h4>
             <p className="text-slate-500 leading-relaxed mb-12 text-sm font-light text-left">Designing comprehensive and customized transport service plans for every client from small shipments to large-scale freight.</p>
             <div className="grid grid-cols-2 gap-6">
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center group hover:border-red-600 transition-all cursor-default">
                  <p className="text-2xl font-black text-red-600 mb-1"><Counter value={15} suffix="+" /></p>
                  <p className="text-[8px] font-medium uppercase text-slate-400 tracking-[0.2em]">Years Experience</p>
                </div>
                <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center group hover:border-[#001F3F] transition-all cursor-default">
                  <p className="text-2xl font-black text-[#001F3F] mb-1">24/7</p>
                  <p className="text-[8px] font-medium uppercase text-slate-400 tracking-[0.2em]">Ops Support</p>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* 6. FAST MOVING LINE 2 */}
      <div className="relative h-[6px] bg-slate-100 overflow-hidden">
        <motion.div animate={{ x: ["100vw", "-100vw"] }} transition={{ duration: 5, repeat: Infinity, ease: "linear" }} className="h-full w-[40%] bg-red-600 rounded-full shadow-[0_0_15px_rgba(220,38,38,0.5)]" />
      </div>
{/* 7. DYNAMIC LOGO STRIP WITH INDUSTRIAL HEADING */}
      <section id="clients" className="py-20 bg-white overflow-hidden border-y border-slate-50">
        <div className="max-w-7xl mx-auto px-6 mb-16 text-left">
          {/* Exact Heading Style from Screenshot */}
          <div className="space-y-2">
            <span className="text-red-600 font-black text-[10px] uppercase tracking-[0.4em] block mb-4">
              PROVEN LOGISTICS EXCELLENCE
            </span>
            <h3 className="text-5xl md:text-7xl font-[1000] text-[#001F3F] leading-[0.85] tracking-tighter uppercase italic">
              TRUSTED BY <br/> 
              <span className="text-red-600">INDUSTRY LEADERS</span>
            </h3>
          </div>
        </div>

        {/* LOGO RUNWAYS */}
        <div className="space-y-4">
          {/* Row 1: Moving Right (Ultra Slow) */}
          <div className="relative flex items-center">
            <motion.div 
              className="flex gap-4 whitespace-nowrap"
              animate={{ x: ["-50%", "0%"] }}
              transition={{ duration: 110, repeat: Infinity, ease: "linear" }}
            >
              {[...clientLogos, ...clientLogos].map((client, i) => (
                <div 
                  key={i} 
                  className="inline-flex items-center gap-4 px-6 py-3 bg-[#001F3F]/5 rounded-full border border-transparent hover:border-red-600/30 hover:bg-white hover:shadow-xl transition-all duration-500 group cursor-default w-auto shrink-0"
                >
                  <img src={client.img} alt={client.name} className="h-6 w-auto object-contain shrink-0" />
                  <span className="text-[10px] font-black text-[#001F3F] uppercase tracking-tight opacity-70 group-hover:opacity-100 whitespace-nowrap">
                    {client.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Row 2: Moving Left (Slow) */}
          <div className="relative flex items-center">
            <motion.div 
              className="flex gap-4 whitespace-nowrap"
              animate={{ x: ["0%", "-50%"] }}
              transition={{ duration: 90, repeat: Infinity, ease: "linear" }}
            >
              {[...clientLogos, ...clientLogos].reverse().map((client, i) => (
                <div 
                  key={i} 
                  className="inline-flex items-center gap-4 px-6 py-3 bg-[#001F3F]/5 rounded-full border border-transparent hover:border-red-600/30 hover:bg-white hover:shadow-xl transition-all duration-500 group cursor-default w-auto shrink-0"
                >
                  <img src={client.img} alt={client.name} className="h-6 w-auto object-contain shrink-0" />
                  <span className="text-[10px] font-black text-[#001F3F] uppercase tracking-tight opacity-70 group-hover:opacity-100 whitespace-nowrap">
                    {client.name}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>
        
        {/* Mirror Fades */}
        
      </section>      {/* 8. SERVICES SECTION */}
      <section id="services" className="py-32 bg-[#001F3F] text-white relative text-left overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-20 uppercase tracking-tighter text-center">Core <span className="text-red-600 italic text-center">Expertise</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { t: "Cross Docking", i: <Truck/>, d: "Applying barcodes to facilitate piece scanning and automated cross docking at destination." },
              { t: "Logistics Projects", i: <Zap/>, d: "Integrated systems designed to optimize the process from order placement to delivery." },
              { t: "Door to Door Service", i: <Ship/>, d: "Offshore consolidation enabling importers to ship goods directly to nearest stores." },
              { t: "Warehousing", i: <Briefcase/>, d: "Efficient storage and distribution with highest possible standard of service delivery." },
              { t: "Forklift Service", i: <Award/>, d: "Expert material handling and staff for heavy cargo and industrial logistics execution." }
            ].map((s, idx) => (
              <div key={idx} className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-red-600 transition-all group">
                <div className="text-red-600 mb-6 group-hover:scale-110 transition-transform">{s.i}</div>
                <h3 className="text-xl font-black uppercase mb-4 tracking-tight">{s.t}</h3>
                <p className="text-white/40 text-sm font-medium tracking-tighter leading-relaxed">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8.5 COMPACT OPERATIONAL SHOWCASE */}
      <section className="py-20 bg-white overflow-hidden relative border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-6 mb-12 relative z-10">
          <motion.span initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} className="text-red-600 font-black text-[10px] uppercase tracking-[0.4em] mb-3 block text-left">Direct Operations</motion.span>
          <h3 className="text-3xl md:text-5xl font-black text-[#001F3F] uppercase tracking-tighter leading-none text-left">Fleet in <span className="text-red-600 italic text-left">Motion</span></h3>
        </div>
        <div className="relative flex items-center">
          <motion.div className="flex gap-5 px-5" animate={{ x: ["0%", "-50%"] }} transition={{ duration: 40, repeat: Infinity, ease: "linear" }}>
            {[...Array(2)].map((_, outerIdx) => (
              <div key={outerIdx} className="flex gap-5">
                {[
                  { t: "Forklift Service", i: "/forklift-op.jpg" },
                  { t: "Warehousing", i: "/warehousing-op.jpg" },
                  { t: "Cross-Docking", i: "/crossdocking-op.jpg" },
                  { t: "Logistic Projects", i: "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?q=80&w=2070" },
                  { t: "Door to Door", i: "https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075" }
                ].map((item, i) => (
                  <motion.div key={i} whileHover={{ scale: 1.03 }} className="relative w-[300px] md:w-[450px] h-[300px] md:h-[350px] rounded-[1.2rem] overflow-hidden group shadow-sm bg-slate-100">
                    <img src={item.i} alt={item.t} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-50 group-hover:opacity-80 transition-opacity duration-500" />
                    <div className="absolute bottom-6 left-8 text-left">
                      <p className="text-white/50 text-[8px] font-medium uppercase tracking-[0.2em] mb-1 text-left">Bilal & CO</p>
                      <h4 className="text-white text-lg font-black uppercase tracking-tight text-left">{item.t}</h4>
                    </div>
                  </motion.div>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 9. DOMESTIC FREIGHT PILLARS */}
      <section id="logistics" className="py-24 bg-white relative overflow-hidden text-left">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <h2 className="text-5xl md:text-7xl font-[1000] tracking-tighter leading-none uppercase italic text-center"><span className="text-[#001F3F]">Specialized &</span> <br/><span className="text-red-600">Domestic Freight</span></h2>
            <p className="text-slate-400 text-[10px] font-black uppercase tracking-[0.5em] mt-8 text-center">Comprehensive Solutions Across Pakistan</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {[
              { t: "Managed Transport", d: "Smooth coordination and efficient supply chain operations.", i: <Users size={32} /> },
              { t: "Multimodal Freight", d: "Expertise in road, rail, and sea transportation for container loads.", i: <Ship size={32} /> },
              { t: "Cold Chain", d: "Reliable refrigerated transport for temperature-sensitive goods.", i: <Snowflake size={32} /> },
              { t: "Nationwide Network", d: "Strong presence across mainland routes providing seamless movement.", i: <Globe size={32} /> }
            ].map((pillar, i) => (
              <motion.div key={i} whileHover={{ y: -15, backgroundColor: "#F8FAFC" }} className="p-10 rounded-[3rem] bg-slate-50/50 border border-slate-100 flex flex-col items-start text-left transition-all duration-300 group">
                <div className="text-red-600 mb-10 group-hover:scale-110 transition-transform">{pillar.i}</div>
                <h4 className="text-[#001F3F] text-xl font-black uppercase tracking-tight mb-4 text-left">{pillar.t}</h4>
                <p className="text-slate-500 text-sm font-medium leading-relaxed text-left">{pillar.d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. REFINED IMPACT SECTION (Proper Alignment Fix) */}
      <section id="stats" className="py-24 bg-[#001329] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 lg:grid-cols-5 gap-4 md:gap-4 relative z-10">
          {[
            { label: "YEARS LEAD", value: 15, suf: "+", icon: <Award size={20}/> },
            { label: "CITY ROUTES", value: 100, suf: "+", icon: <Globe size={20}/> },
            { label: "SAFE TRIPS", value: 50000, suf: "+", icon: <CheckCircle size={20}/> },
            { label: "ACTIVE FLEET", value: 200, suf: "+", icon: <Users size={20}/> },
            { label: "MONTHLY ROUTES", value: 1200, suf: "+", icon: <Truck size={20}/> }
          ].map((stat, i) => (
            <motion.div key={i} whileHover={{ y: -5 }} className="flex flex-col items-center justify-center p-6 md:p-6 rounded-[2.5rem] bg-white/5 border border-white/10 backdrop-blur-md cursor-default text-center group transition-all min-w-0">
              <div className="text-red-600 mb-3 flex justify-center group-hover:scale-110 transition-transform">{stat.icon}</div>
              {/* Reduced font size slightly on value to prevent overflow and added tracking-tighter */}
              <h5 className="text-3xl md:text-4xl font-black text-white mb-1 group-hover:text-red-500 transition-colors tracking-tighter">
                <Counter value={stat.value} suffix={stat.suf} />
              </h5>
              <p className="text-[7px] md:text-[8px] font-medium uppercase tracking-[0.2em] text-white/40 leading-tight text-center truncate w-full">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 10. SOPHISTICATED QUOTE */}
      <section className="py-32 bg-white relative text-center">
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center">
          <Quote size={40} className="text-[#001F3F]/10 mx-auto mb-10" />
          <h3 className="text-3xl md:text-5xl font-light text-[#001F3F] italic leading-[1.3] tracking-tight max-w-4xl mx-auto">
            "Bridging the gap between cargo and destination with <span className="text-red-600 font-black not-italic underline decoration-[#001F3F]/10 underline-offset-[12px]">Precision</span> and <span className="text-red-600 font-black not-italic underline decoration-[#001F3F]/10 underline-offset-[12px]">Integrity</span>"
          </h3>
        </div>
      </section>

      {/* 11. FOUNDER SECTION */}
      <section id="founder" className="py-32 bg-slate-50 relative text-left">
        <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-16 lg:gap-32 items-center text-left relative z-10">
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-full max-w-[450px] shadow-2xl rounded-2xl overflow-hidden group">
              <img src="/founder.png" alt="Founder" className="w-full h-auto transition-all duration-700 group-hover:scale-105" />
              <div className="absolute bottom-0 left-0 w-full h-[15px] bg-red-600 shadow-lg shadow-red-600/20"></div>
            </div>
          </div>
          <div className="text-left flex flex-col items-start space-y-8">
            <h2 className="text-[40px] md:text-[56px] font-black text-[#001F3F] leading-[1] uppercase tracking-tighter text-left">BILAL RAFIQ <br/><span className="text-red-600 text-left">KHAWAJA</span></h2>
            <p className="text-lg md:text-xl text-slate-500 font-light italic leading-relaxed max-w-lg text-left">"Transportation is more than movement it is about enhancing lives, building connections, and creating experiences that truly matter."</p>
            <div className="space-y-4 pt-4 text-left"><div className="h-1.5 w-16 bg-red-600 rounded-full text-left"></div><p className="text-[11px] font-black uppercase tracking-[0.4em] text-[#001F3F] text-left">FOUNDER & CEO, BILAL & CO.</p></div>
          </div>
        </div>
      </section>

      {/* 12. 7R STANDARD */}
      <section className="py-24 bg-[#001F3F] text-white relative text-center">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h4 className="text-3xl font-black mb-16 italic tracking-tighter uppercase underline decoration-red-600 underline-offset-8 text-center">The 7 R's Standard</h4>
          <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
            {["Product", "Quantity", "Condition", "Place", "Time", "Customer", "Cost"].map((r, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-red-600 transition-all text-center">
                <p className="text-[10px] text-white/40 mb-1 uppercase font-medium text-center">Right</p>
                <p className="font-black text-xs uppercase tracking-tight text-center">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

{/* 11. COLORFUL CONTACT SECTION WITH DUAL ADDRESSES */}
<section id="contact" className="py-16 bg-white relative overflow-hidden">
  <div className="max-w-6xl mx-auto px-6 relative z-10 text-left">
    
    <div className="text-left mb-10">
      <span className="text-red-600 font-black text-[9px] uppercase tracking-[0.5em] mb-2 block text-left">Connect</span>
      <h2 className="text-3xl md:text-5xl font-black text-[#001F3F] uppercase tracking-tighter text-left">
        Get A <span className="text-red-600 italic text-left">Quote</span>
      </h2>
    </div>

    <div className="bg-white rounded-[2.5rem] shadow-[0_30px_60px_-15px_rgba(0,31,63,0.15)] border border-slate-100 overflow-hidden text-left">
      <div className="grid lg:grid-cols-12 items-stretch text-left">
        
        {/* LEFT: COLORFUL MAP */}
        <div className="lg:col-span-6 h-[350px] lg:h-auto relative group">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3619.447381877348!2d67.068132176043!3d24.882715944365756!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3eb33efba3b5d939%3A0x6b093f1857945037!2sPark%20Avenue!5e0!3m2!1sen!2s!4v1713192000000!5m2!1sen!2s"
            className="w-full h-full border-0 transition-all duration-700"
            allowFullScreen
            loading="lazy"
          />
          <a 
            href="https://maps.app.goo.gl/YUfffsiPAqKGTUN7" 
            target="_blank"
            className="absolute bottom-6 left-6 bg-white/95 backdrop-blur-sm px-5 py-2.5 rounded-xl shadow-lg flex items-center gap-2 hover:bg-red-600 hover:text-white transition-all group/btn text-left"
          >
            <MapPin size={14} className="text-red-600 group-hover/btn:text-white" />
            <span className="text-[9px] font-black uppercase tracking-widest text-[#001F3F] group-hover/btn:text-white text-left">Open in Maps</span>
          </a>
        </div>

        {/* RIGHT: FORM WITH MOBILE OPTION */}
        <div className="lg:col-span-6 p-10 lg:p-12 bg-white text-left">
          <form className="space-y-6 text-left" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="space-y-1 text-left">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1 text-left">Full Name</p>
                <input type="text" name="user_name" placeholder="Your Name" className="w-full py-3 border-b border-slate-200 focus:border-red-600 outline-none transition-colors bg-transparent text-sm font-medium text-left" required />
              </div>
              <div className="space-y-1 text-left">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1 text-left">Mobile Number</p>
                <input type="tel" name="user_phone" placeholder="+92-XXX-XXXXXXX" className="w-full py-3 border-b border-slate-200 focus:border-red-600 outline-none transition-colors bg-transparent text-sm font-medium text-left" required />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
              <div className="space-y-1 text-left">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1 text-left">Email Address</p>
                <input type="email" name="user_email" placeholder="email@example.com" className="w-full py-3 border-b border-slate-200 focus:border-red-600 outline-none transition-colors bg-transparent text-sm font-medium text-left" required />
              </div>
              <div className="space-y-1 text-left">
                <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1 text-left">Select Service</p>
                <select name="service_type" className="w-full py-3 border-b border-slate-200 focus:border-red-600 outline-none transition-colors bg-transparent text-sm font-medium appearance-none cursor-pointer text-left" required>
                  <option value="" disabled selected>Choose a service</option>
                  <option value="Cross-Docking">Cross-Docking</option>
                  <option value="Logistics Projects">Logistics Projects</option>
                  <option value="Warehousing">Warehousing</option>
                  <option value="Door to Door Service">Door to Door Service</option>
                  <option value="Forklift Service">Forklift Service</option>
                </select>
              </div>
            </div>

            <div className="space-y-1 text-left">
              <p className="text-[8px] font-black text-slate-400 uppercase tracking-widest ml-1 text-left">Message</p>
              <textarea name="message" rows={1} placeholder="How can we help?" className="w-full py-3 border-b border-slate-200 focus:border-red-600 outline-none transition-colors bg-transparent text-sm font-medium resize-none text-left" required />
            </div>
            
            <button type="submit" className="w-full bg-[#001F3F] text-white font-black py-4 rounded-xl hover:bg-red-600 transition-all uppercase tracking-[0.2em] text-[9px] shadow-lg text-center">
              Submit Inquiry
            </button>
          </form>
        </div>
      </div>

      {/* LOWER ICON BAR WITH DUAL ADDRESSES */}
      <div className="bg-slate-50/50 border-t border-slate-100 grid md:grid-cols-4 divide-x divide-slate-100 text-left">
        
        {/* 1. Phone Group */}
        <div className="p-6 flex flex-col gap-3 transition-all cursor-pointer group text-left hover:bg-red-50">
          <div className="bg-white w-fit p-2 rounded-lg shadow-sm group-hover:bg-red-600 group-hover:text-white transition-all"><Phone size={14} /></div>
          <div className="text-left">
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 text-left">Contact</p>
            <p className="text-[10px] font-bold text-[#001F3F] text-left leading-tight">+92-334-3258058<br/>+92-301-2717634</p>
          </div>
        </div>

        {/* 2. Email Group */}
        <div className="p-6 flex flex-col gap-3 transition-all cursor-pointer group text-left hover:bg-slate-100">
          <div className="bg-white w-fit p-2 rounded-lg shadow-sm group-hover:bg-[#001F3F] group-hover:text-white transition-all"><Mail size={14} /></div>
          <div className="text-left">
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 text-left">Email</p>
            <p className="text-[10px] font-bold text-[#001F3F] text-left truncate">Info@bilalandco.net</p>
          </div>
        </div>

        {/* 3. Address 01: Head Office */}
        <a href="https://maps.app.goo.gl/4gzZjvyLN1r1baRe6" target="_blank" className="p-6 flex flex-col gap-3 transition-all cursor-pointer group text-left hover:bg-red-50">
          <div className="bg-white w-fit p-2 rounded-lg shadow-sm group-hover:bg-red-600 group-hover:text-white transition-all"><MapPin size={14} /></div>
          <div className="text-left">
            <p className="text-[7px] font-black text-red-600 uppercase tracking-[0.2em] mb-1 text-left">Head Office</p>
            <p className="text-[10px] font-bold text-[#001F3F] text-left leading-tight">Office #808, Park Avenue, 8th Floor, Shahrah-e-Faisal, Karachi.</p>
          </div>
        </a>

        {/* 4. Address 02: Branch Office */}
        <a href="https://maps.app.goo.gl/nimb6RYZinn7c1w89" target="_blank" className="p-6 flex flex-col gap-3 transition-all cursor-pointer group text-left hover:bg-red-50">
          <div className="bg-white w-fit p-2 rounded-lg shadow-sm group-hover:bg-red-600 group-hover:text-white transition-all"><MapPin size={14} /></div>
          <div className="text-left">
            <p className="text-[7px] font-black text-slate-400 uppercase tracking-[0.2em] mb-1 text-left">Branch Office</p>
            <p className="text-[10px] font-bold text-[#001F3F] text-left leading-tight">Suit #210, 2nd Floor, Crown Plaza, Mauripur Road, Karachi.</p>
          </div>
        </a>

      </div>
    </div>
  </div>
</section>
      {/* 14. FOOTER */}
      <footer className="bg-[#000d1a] py-24 text-white text-left">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16 mb-16 border-b border-white/5 pb-16 relative z-10 text-left">
          <div className="col-span-2 text-left">
            <h1 className="text-4xl font-black mb-8 tracking-tighter uppercase italic text-white text-left">BILAL & CO</h1>
            <p className="text-slate-400 text-sm font-light leading-relaxed max-w-sm text-left">Since 2008, we have been a trusted nationwide transport company standardizing the industry across Pakistan.</p>
          </div>
          <div className="flex flex-col gap-4 pt-4 text-left">
            <h5 className="text-red-600 text-[11px] font-black uppercase tracking-widest text-left">Navigation</h5>
            <div className="flex flex-col gap-3 font-light text-sm text-slate-400 text-left">
              <button onClick={() => scrollToIndex('about')} className="hover:text-white transition-colors text-left uppercase">About Us</button>
              <button onClick={() => scrollToIndex('services')} className="hover:text-white transition-colors text-left uppercase">Our Services</button>
              <button onClick={() => scrollToIndex('founder')} className="hover:text-white transition-colors text-left uppercase">Founder Message</button>
            </div>
          </div>
          <div className="space-y-4 pt-4 text-left">
            <h5 className="text-red-600 text-[11px] font-black uppercase tracking-widest text-left">Connect</h5>
            <div className="font-light text-sm text-slate-400 space-y-2 text-left uppercase"><p>PK: +92-334-3258058</p><p>Email: Info@bilalandco.net</p><p>Office #808, Park Avenue, 8th Floor, Shahrah-e-Faisal, Karachi.</p></div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[9px] text-slate-700 font-bold uppercase tracking-[0.5em] text-left">
          <p className="text-left font-bold">© 2026 Bilal & Co. All Rights Reserved.</p>
          <p className="font-light tracking-normal lowercase opacity-50 text-left"></p>
        </div>
      </footer>
{/* FLOATING WHATSAPP BUTTON - UPDATED NUMBER & POSITION */}
<a 
  href="https://wa.me/923249230521?text=Hello%20Bilal%20%26%20Co,%20I%20visited%20your%20website%20and%20need%20a%20logistics%20quote."
  target="_blank"
  rel="noopener noreferrer"
  className="fixed bottom-8 left-8 z-50 bg-[#25D366] p-4 rounded-full shadow-2xl hover:scale-110 transition-all active:scale-95 flex items-center justify-center group"
>
  <Phone size={28} color="white" />
  
  {/* Notification Ping */}
  <span className="absolute -top-1 -right-1 flex h-4 w-4">
    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
    <span className="relative inline-flex rounded-full h-4 w-4 bg-green-600"></span>
  </span>
  
  {/* Tooltip - Now opens to the right */}
  <span className="absolute left-16 bg-white text-[#001F3F] text-xs font-bold px-3 py-2 rounded-lg shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap border border-slate-100 pointer-events-none">
    Chat with Logistics Expert
  </span>
</a>
    </div>
    
  );
}