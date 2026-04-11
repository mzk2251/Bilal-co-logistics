"use client";
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Truck, Globe, Shield, ChevronRight, Phone, Mail, MapPin, 
  CheckCircle, Users, Briefcase, Award, Zap, Ship, Quote, History, Menu, X, ArrowUp
} from 'lucide-react';

export default function BilalCoSmartHub() {
  const [hidden, setHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const [isHubOpen, setIsHubOpen] = useState(false);
  
  const { scrollY, scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    const previous = scrollY.getPrevious() ?? 0;
    setIsAtTop(latest < 50);
    // Hide nav on scroll down, show on scroll up
    if (latest > 150 && latest > previous) { setHidden(true); } 
    else { setHidden(false); }
  });

  const clientLogos = [
    { name: "NLC", img: "/logo-nlc.png" }, { name: "Indus Dyeing", img: "/logo-indus.png" },
    { name: "Louis Dreyfus", img: "/logo-ldc.png" }, { name: "Nagina Group", img: "/logo-nagina.png" },
    { name: "Moiz Textile", img: "/logo-moiz.png" }, { name: "Samira Fabrics", img: "/logo-samira.png" },
    { name: "Hellman", img: "/logo-hellman.png" }
  ];

  const sections = [
    { name: 'Home', id: 'home' },
    { name: 'About', id: 'about' },
    { name: 'Services', id: 'services' },
    { name: 'Impact', id: 'stats' },
    { name: 'Founder', id: 'founder' },
    { name: 'Contact', id: 'contact' }
  ];

  const scrollToIndex = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
    setIsHubOpen(false);
  };

  return (
    <div id="home" className="min-h-screen bg-white font-sans text-slate-900 selection:bg-red-600 selection:text-white antialiased overflow-x-hidden">
      
      {/* 1. NAVIGATION (Fades on Scroll) */}
      <motion.nav 
        variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: -100 } }}
        animate={hidden ? "hidden" : "visible"}
        className={`fixed w-full z-50 transition-all duration-500 ${
          isAtTop ? "bg-[#001F3F]/90 backdrop-blur-md py-6" : "bg-white shadow-xl border-b-4 border-red-600 py-3" 
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6">
          <div className="flex items-center gap-4 text-white">
            <div className="bg-white p-1 rounded shadow-sm">
              <img src="/logo.png" alt="Logo" className="h-8 w-auto" />
            </div>
            <h1 className={`text-xl font-black tracking-tight uppercase ${isAtTop ? "text-white" : "text-[#001F3F]"}`}>BILAL & CO</h1>
          </div>
          <div className={`hidden md:flex gap-8 items-center text-[10px] font-bold uppercase tracking-widest ${isAtTop ? "text-white/80" : "text-slate-600"}`}>
            {sections.slice(1, 5).map((sec) => (
              <button key={sec.id} onClick={() => scrollToIndex(sec.id)} className="hover:text-red-500 transition-colors uppercase">{sec.name}</button>
            ))}
            <button onClick={() => scrollToIndex('contact')} className="bg-red-600 text-white px-6 py-2 rounded-full font-black text-[10px] uppercase shadow-lg shadow-red-600/20 active:scale-95 transition-all">Get Quote</button>
          </div>
        </div>
      </motion.nav>

      {/* 2. FLOATING SMART HUB (Bottom Right) */}
      <div className="fixed bottom-8 right-8 z-[100] flex flex-col items-end gap-4">
        <AnimatePresence>
          {isHubOpen && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 20 }}
              className="bg-[#001F3F] border border-white/10 p-4 rounded-[2rem] shadow-3xl mb-2 flex flex-col gap-2 min-w-[160px]"
            >
              {sections.map((sec) => (
                <button 
                  key={sec.id} 
                  onClick={() => scrollToIndex(sec.id)}
                  className="text-white/70 hover:text-red-500 text-[10px] font-black uppercase tracking-widest p-3 text-right transition-colors border-b border-white/5 last:border-0"
                >
                  {sec.name}
                </button>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <button 
          onClick={() => setIsHubOpen(!isHubOpen)}
          className="relative h-16 w-16 bg-[#001F3F] rounded-full flex items-center justify-center text-white shadow-2xl group border border-white/10 overflow-hidden"
        >
          {/* Progress Ring Background */}
          <svg className="absolute inset-0 h-full w-full -rotate-90">
            <motion.circle
              cx="32" cy="32" r="30"
              fill="transparent"
              stroke="rgba(220, 38, 38, 0.2)"
              strokeWidth="4"
            />
            <motion.circle
              cx="32" cy="32" r="30"
              fill="transparent"
              stroke="#DC2626"
              strokeWidth="4"
              strokeDasharray="188.5"
              style={{ strokeDashoffset: useTransform(scrollYProgress, [0, 1], [188.5, 0]) }}
            />
          </svg>
          <div className="relative z-10">
            {isHubOpen ? <X size={24} /> : <Menu size={24} />}
          </div>
        </button>
      </div>

      {/* --- HERO SECTION --- */}
      <header className="bg-[#001F3F] h-screen flex items-center relative overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0 opacity-40">
          <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" className="w-full h-full object-cover grayscale" alt="Truck" />
        </motion.div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-12 items-center pt-20">
          <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
            <span className="bg-red-600 text-white text-[9px] font-black px-3 py-1 rounded mb-6 inline-block uppercase tracking-[0.3em]">Established 2008</span>
            <h2 className="text-6xl md:text-8xl font-black text-white leading-[1.1] mb-10 tracking-tighter uppercase">Moving <br/> <span className="text-red-600 italic">Pakistan</span> <br/> Forward.</h2>
            <button onClick={() => scrollToIndex('contact')} className="bg-red-600 text-white px-10 py-4 rounded-xl font-black uppercase text-xs flex items-center gap-3 shadow-2xl">Start Your Journey <ChevronRight size={18} /></button>
          </motion.div>
          <div className="flex flex-col gap-4 items-end hidden md:flex">
             {[{ t: "COVERAGE", d: "Major cities 24/7", i: <Globe size={20}/> }, { t: "TRACKING", d: "Live updates", i: <Zap size={20}/> }, { t: "SAFETY", d: "Standardized policy", i: <Shield size={20}/> }].map((card, i) => (
               <div key={i} className="bg-white/5 backdrop-blur-xl border-l-4 border-red-600 p-6 rounded-2xl w-72 flex items-center gap-4 border border-white/5 shadow-2xl">
                 <div className="text-red-600">{card.i}</div>
                 <div><p className="text-white font-black text-[10px] tracking-widest uppercase">{card.t}</p><p className="text-white/40 text-[9px] font-bold uppercase">{card.d}</p></div>
               </div>
             ))}
          </div>
        </div>
      </header>

      {/* --- ABOUT SECTION --- */}
      <section id="about" className="py-32 bg-white relative text-left">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="flex items-center gap-2"><History size={16} className="text-red-600" /><span className="text-red-600 font-black text-[10px] uppercase tracking-[0.3em]">Since 2008</span></div>
            <h2 className="text-5xl md:text-[64px] font-black text-[#001F3F] leading-[1.1] tracking-tighter uppercase">Reliable nationwide <br/> <span className="text-red-600">Land Transport.</span></h2>
            <p className="text-slate-500 text-lg leading-relaxed max-w-xl">We have been a trusted local and nationwide transport company, specializing in reliable cargo and freight movement across the country via land. With years of experience, we deliver efficient, secure, and timely logistics solutions.</p>
          </div>
          <div className="bg-slate-50 p-12 rounded-[3.5rem] border border-slate-100 shadow-sm relative">
             <div className="relative z-10">
                <h4 className="text-xl font-black text-[#001F3F] uppercase tracking-widest mb-8">Our Commitment</h4>
                <p className="text-slate-500 leading-relaxed mb-12 text-sm font-medium">Our team is committed to designing comprehensive and customized transport service plans, ensuring smooth supply chain operations for every client.</p>
                <div className="grid grid-cols-2 gap-6">
                   <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                      <p className="text-2xl font-black text-red-600 mb-1">15+</p>
                      <p className="text-[8px] font-black uppercase text-slate-400 tracking-[0.2em]">Years Experience</p>
                   </div>
                   <div className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm text-center">
                      <p className="text-2xl font-black text-[#001F3F] mb-1">24/7</p>
                      <p className="text-[8px] font-black uppercase text-slate-400 tracking-[0.2em]">Ops Support</p>
                   </div>
                </div>
             </div>
          </div>
        </div>
      </section>

      {/* --- CLIENT LOGO SLIDE --- */}
      <section className="py-16 border-y border-slate-100 bg-white overflow-hidden">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 30, repeat: Infinity, ease: "linear" }} className="flex gap-24 items-center whitespace-nowrap">
          {[...clientLogos, ...clientLogos].map((client, i) => (
            <img key={i} src={client.img} alt={client.name} className="h-10 opacity-30 grayscale hover:opacity-100 transition-opacity" />
          ))}
        </motion.div>
      </section>

      {/* --- SERVICES SECTION --- */}
      <section id="services" className="py-24 bg-[#001F3F] text-white overflow-hidden relative text-left">
        <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 rotate-90 text-[180px] font-black text-white/5 uppercase select-none pointer-events-none whitespace-nowrap">Capabilities</div>
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-4xl font-black mb-20 uppercase tracking-tighter text-center">Our Core <span className="text-red-600 italic">Expertise</span></h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[ { t: "Cross Docking", i: <Truck/> }, { t: "Logistics Projects", i: <Zap/> }, { t: "Door to Door Service", i: <Ship/> }, { t: "Warehousing", i: <Briefcase/> }, { t: "Forklift Service", i: <Award/> } ].map((s, idx) => (
              <div key={idx} className="p-10 rounded-3xl bg-white/5 border border-white/10 hover:border-red-600 transition-all group">
                <div className="text-red-600 mb-6 group-hover:scale-110 transition-transform">{s.i}</div>
                <h3 className="text-xl font-black uppercase mb-4 tracking-tight">{s.t}</h3>
                <p className="text-white/40 text-sm leading-relaxed uppercase font-bold tracking-tighter">Efficient nationwide transport movement with 100% integrity.</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* --- IMPACT SECTION --- */}
      <section id="stats" className="py-24 bg-white border-b border-slate-50">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[ { label: "YEARS LEAD", value: "15+", icon: <Award className="mx-auto mb-4 text-red-600" size={32}/> }, { label: "CITY ROUTES", value: "100+", icon: <Globe className="mx-auto mb-4 text-red-600" size={32}/> }, { label: "SAFE TRIPS", value: "50k+", icon: <CheckCircle className="mx-auto mb-4 text-red-600" size={32}/> }, { label: "ACTIVE FLEET", value: "200+", icon: <Users className="mx-auto mb-4 text-red-600" size={32}/> } ].map((stat, i) => (
            <div key={i}>{stat.icon}<h5 className="text-5xl font-black text-[#001F3F] mb-1">{stat.value}</h5><p className="text-[10px] font-bold uppercase tracking-[0.2em] text-slate-400">{stat.label}</p></div>
          ))}
        </div>
      </section>

      {/* --- QUOTE SECTION --- */}
      <section className="py-24 bg-[#001F3F] text-center relative overflow-hidden">
        <div className="max-w-4xl mx-auto px-6 relative z-10 text-center">
           <Quote size={40} className="text-red-600 mx-auto mb-8 opacity-40" />
           <h3 className="text-2xl md:text-3xl font-medium text-white italic leading-snug tracking-tight">"Bridging the gap between cargo and destination <br className="hidden md:block"/> with <span className="text-red-600">Precision</span> and <span className="text-red-600">Integrity</span>."</h3>
        </div>
      </section>

     {/* 8. FOUNDER SECTION - EXACT SCREENSHOT MATCH */}
      <section id="founder" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 lg:gap-32 items-center">
          
          {/* Left Side: The Image with the Red Bottom Bar */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-full max-w-[450px] shadow-2xl rounded-2xl overflow-hidden group">
              {/* Founder Image */}
              <img 
                src="/founder.png" 
                alt="Bilal Rafiq Khawaja" 
                className="w-full h-auto object-cover grayscale group-hover:grayscale-0 transition-all duration-700" 
              />
              
              {/* THE RED BAR AT THE BOTTOM (From your screenshot) */}
              <div className="absolute bottom-0 left-0 w-full h-[15px] bg-red-600 shadow-[0_-5px_20px_rgba(220,38,38,0.4)]"></div>
            </div>
          </div>

          {/* Right Side: Text & Brand Identity */}
          <div className="text-left flex flex-col items-start space-y-8">
            {/* The Name with Custom Sizing */}
            <div className="space-y-1">
              <h2 className="text-[40px] md:text-[56px] font-black text-[#001F3F] leading-[1] uppercase tracking-tighter">
                BILAL RAFIQ <br/>
                <span className="text-red-600">KHAWAJA</span>
              </h2>
            </div>

            {/* The Quote with Italic Styling */}
            <p className="text-lg md:text-xl text-slate-500 font-medium italic leading-relaxed max-w-lg border-l-0 pl-0">
              "At our core, we believe transportation is more than movement—it is about enhancing lives, building connections, and creating experiences that truly matter."
            </p>

            {/* The Signature Red Line and Designation */}
            <div className="space-y-4 pt-4">
              <div className="h-1.5 w-16 bg-red-600 rounded-full"></div>
              <p className="text-[11px] font-black uppercase tracking-[0.4em] text-[#001F3F]">
                FOUNDER & CEO, BILAL & CO.
              </p>
            </div>
          </div>

        </div>
      </section>
     

      {/* --- 7R SECTION --- */}
      <section className="py-24 bg-[#001F3F] text-white relative">
        <div className="max-w-5xl mx-auto px-6 text-center relative z-10">
          <h4 className="text-3xl font-black mb-16 italic tracking-tighter uppercase underline decoration-red-600 underline-offset-8">The 7 R's Standard</h4>
          <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
            {["Product", "Quantity", "Condition", "Place", "Time", "Customer", "Cost"].map((r, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-red-600 transition-all text-center group">
                <p className="text-[10px] text-white/40 mb-1 uppercase font-bold group-hover:text-white transition-colors">Right</p>
                <p className="font-black text-xs uppercase tracking-tight">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
{/* 10. CONTACT SECTION - FULL RESTORATION WITH WHATSAPP FIX */}
      <section id="contact" className="py-24 bg-slate-50 px-6">
        <div className="max-w-6xl mx-auto">
          
          <div className="bg-white rounded-[3rem] shadow-2xl overflow-hidden border border-slate-100 flex flex-col md:grid md:grid-cols-12 min-h-[580px]">
            
            {/* LEFT NAVY PANEL: CONTACTS & ADDRESS */}
            <div className="bg-[#001F3F] p-12 md:col-span-5 flex flex-col justify-between relative text-white text-left">
              <div className="space-y-8 relative z-10">
                <div className="space-y-3">
                  <h4 className="text-5xl font-black uppercase tracking-tighter leading-none">Contact <br/> <span className="text-red-600">Us</span></h4>
                  <div className="flex h-1.5 w-28 rounded-full overflow-hidden">
                    <div className="w-1/2 bg-[#0a2647]"></div>
                    <div className="w-1/2 bg-red-600"></div>
                  </div>
                </div>

                <div className="space-y-7 pt-6">
                  {/* PHONE NUMBERS */}
                  <div className="flex items-start gap-4">
                    <div className="bg-red-600 p-2.5 rounded-full shadow-lg shadow-red-900/40">
                      <Phone size={16} className="text-white fill-white"/>
                    </div>
                    <div className="text-[14px] font-black leading-relaxed tracking-tight">
                      <p>+92-334-3258058</p>
                      <p>+92-301-2717634</p>
                    </div>
                  </div>

                  {/* WHATSAPP CLICK-TO-CHAT */}
                  <a 
                    href="https://wa.me/923249230521" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 group cursor-pointer"
                  >
                    <div className="bg-[#25D366] p-2.5 rounded-full shadow-lg shadow-green-900/20 group-hover:scale-110 transition-transform">
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="white">
                        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.414 0 0 5.414 0 12.05c0 2.123.552 4.197 1.602 6.013L0 24l6.135-1.61a11.787 11.787 0 005.91 1.586h.005c6.635 0 12.05-5.415 12.05-12.05 0-3.212-1.251-6.232-3.522-8.504z"/></svg>
                    </div>
                    <div className="text-[14px] font-black group-hover:text-[#25D366] transition-colors">
                      <p>+92-324-9230521</p>
                      <span className="text-[8px] uppercase tracking-widest text-slate-400 block -mt-1">Click to Chat</span>
                    </div>
                  </a>

                  {/* EMAIL ADDRESS */}
                  <div className="flex items-center gap-4">
                    <div className="bg-red-600 p-2.5 rounded-full shadow-lg shadow-red-900/40">
                      <Mail size={16} className="text-white fill-white"/>
                    </div>
                    <p className="text-[14px] font-black uppercase">Bilalcompanykhi@gmail.com</p>
                  </div>
                </div>
              </div>

              {/* ADDRESS & DIRECTIONS */}
              <div className="pt-10 border-t border-white/10 relative z-10">
                <p className="text-[10px] text-slate-400 font-black uppercase tracking-[0.3em] mb-4">Headquarters</p>
                <div className="space-y-4">
                  <p className="text-[12px] font-bold leading-relaxed text-white/90">
                    Suit # 210, 2nd floor, Crown Plaza, <br/>
                    Old Truck Stand, Marripur, <br/>
                    Karachi, Pakistan.
                  </p>
                  <a 
                    href="https://www.google.com/maps/dir/?api=1&destination=Suit+%23+210,+2nd+floor,+Crown+Plaza,+Old+Truck+Stand,+Marripur,+Karachi,+Pakistan" 
                    target="_blank" 
                    className="inline-flex items-center gap-2 text-red-500 font-black text-[10px] uppercase tracking-[0.2em] group/link hover:text-white transition-all"
                  >
                    <MapPin size={12}/>
                    <span className="border-b border-red-600 group-hover/link:border-white transition-colors">Get Directions</span>
                    <ChevronRight size={10} className="group-hover/link:translate-x-1 transition-transform"/>
                  </a>
                </div>
              </div>
            </div>

            {/* RIGHT PANEL: RESTORED FORM */}
            <div className="p-12 md:col-span-7 bg-white flex flex-col justify-center text-left">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">Full Name</label>
                    <input type="text" placeholder="e.g. Muhammad Ziyad" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-red-600 font-bold text-xs transition-all shadow-inner" />
                  </div>
                  <div className="space-y-1">
                    <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">Email Address</label>
                    <input type="email" placeholder="e.g. zi@example.com" className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-red-600 font-bold text-xs transition-all shadow-inner" />
                  </div>
                </div>
                
                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">Required Service</label>
                  <div className="relative">
                    <select className="w-full p-4 bg-white border-2 border-slate-100 rounded-xl outline-none focus:border-red-600 font-black text-xs text-[#001F3F] cursor-pointer appearance-none shadow-sm transition-all">
                      <option value="" disabled selected>SELECT CARGO SERVICE</option>
                      <option>Cross Docking</option>
                      <option>Logistics Projects</option>
                      <option>Warehousing</option>
                      <option>Door to Door Service</option>
                    </select>
                    <div className="absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none text-red-600">
                      <ChevronRight size={16} className="rotate-90"/>
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-[9px] font-black uppercase text-slate-400 tracking-widest ml-1">Cargo Details</label>
                  <textarea 
                    placeholder="Describe your cargo requirements, weight, and destination..." 
                    className="w-full p-4 bg-slate-50 border border-slate-100 rounded-xl outline-none focus:border-red-600 font-bold text-xs h-32 resize-none transition-all shadow-inner"
                  ></textarea>
                </div>

                <button className="w-full bg-red-600 text-white font-black py-5 rounded-2xl hover:bg-[#001F3F] transition-all uppercase tracking-[0.4em] text-[10px] shadow-2xl shadow-red-900/20 active:scale-[0.98]">
                  SUBMIT REQUEST
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>
      {/* --- FOOTER --- */}
      <footer className="bg-[#000d1a] py-24 text-white text-left">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-16 mb-16 border-b border-white/5 pb-16 text-left">
          <div className="col-span-2"><h1 className="text-4xl font-black mb-8 tracking-tighter uppercase italic">BILAL & CO</h1><p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest leading-loose max-w-sm">Operational excellence since 2008.</p></div>
          <div className="flex flex-col gap-4 uppercase text-[10px] font-black tracking-widest pt-4"><h5 className="text-red-600">Navigation</h5><button onClick={() => scrollToIndex('about')} className="text-slate-500 hover:text-white transition-colors text-left">History</button><button onClick={() => scrollToIndex('services')} className="text-slate-500 hover:text-white transition-colors text-left">Expertise</button><button onClick={() => scrollToIndex('founder')} className="text-slate-500 hover:text-white transition-colors text-left">Founder</button></div>
          <div className="text-left space-y-4 text-slate-500 text-[10px] font-black uppercase tracking-widest pt-4"><h5 className="text-red-600">Connect</h5><p>+92-334-3258058</p><p>Suit # 210, 2nd floor, crown plaza, old
truck stand, marripur, karachi, Pakistan</p></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-[9px] text-slate-700 font-black uppercase tracking-[0.5em]"><p>© 2026 Bilal & Co.</p><p>Dev: Muhammad Ziyad</p></div>
      </footer>
    </div>
  );
}