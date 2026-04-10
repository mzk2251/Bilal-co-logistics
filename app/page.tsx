"use client";
import React, { useState } from 'react';
import { motion, useScroll, useMotionValueEvent, useTransform } from 'framer-motion';
import { Truck, Globe, Shield, ChevronRight, Phone, Mail, MapPin, CheckCircle, Users, Briefcase, Award, Zap, Ship, Quote, History } from 'lucide-react';

export default function BilalCoRedBlue() {
  const [hidden, setHidden] = useState(false);
  const [isAtTop, setIsAtTop] = useState(true);
  const { scrollY, scrollYProgress } = useScroll();
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setIsAtTop(latest < 50);
    const previous = scrollY.getPrevious() ?? 0;
    if (latest > previous && latest > 150) { setHidden(true); } 
    else { setHidden(false); }
  });

  const clientLogos = [
    { name: "NLC", img: "/logo-nlc.png" }, { name: "Indus Dyeing", img: "/logo-indus.png" },
    { name: "Louis Dreyfus", img: "/logo-ldc.png" }, { name: "Nagina Group", img: "/logo-nagina.png" },
    { name: "Moiz Textile", img: "/logo-moiz.png" }, { name: "Samira Fabrics", img: "/logo-samira.png" },
    { name: "Hellman", img: "/logo-hellman.png" }
  ];

  const scrollToContact = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) { contactSection.scrollIntoView({ behavior: 'smooth' }); }
  };

  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-red-600 selection:text-white">
      
      {/* 1. NAVIGATION (FOUNDER RESTORED) */}
      <motion.nav 
        variants={{ visible: { opacity: 1, y: 0 }, hidden: { opacity: 0, y: -100 } }}
        animate={hidden ? "hidden" : "visible"}
        transition={{ duration: 0.4 }}
        className={`fixed top-0 w-full z-50 transition-all duration-300 ${
          isAtTop ? "bg-[#001F3F]/40 backdrop-blur-md border-b border-white/5 p-6" 
                  : "bg-white/95 backdrop-blur-xl shadow-2xl border-b-4 border-red-600 p-4" 
        }`}
      >
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="bg-white p-1.5 rounded-lg shadow-sm">
              <img src="/logo.png" alt="Logo" className="h-10 w-auto" />
            </div>
            <h1 className={`text-2xl font-black tracking-tighter transition-colors ${isAtTop ? "text-white" : "text-[#001F3F]"}`}>BILAL & CO</h1>
          </div>
          <div className={`hidden md:flex gap-10 items-center text-xs font-bold uppercase tracking-[0.2em] ${isAtTop ? "text-white" : "text-[#001F3F]"}`}>
            <a href="#about" className="hover:text-red-600 transition-colors">About</a>
            <a href="#services" className="hover:text-red-600 transition-colors">Services</a>
            <a href="#founder" className="hover:text-red-600 transition-colors">Founder</a>
            <a href="#contact" className="hover:text-red-600 transition-colors">Contact</a>
            <button onClick={scrollToContact} className="bg-red-600 text-white px-8 py-3 rounded-full font-black hover:bg-red-700 transition-all shadow-xl shadow-red-900/40 uppercase text-[10px]">Get Quote</button>
          </div>
        </div>
      </motion.nav>

      {/* 2. HERO SECTION */}
      <header className="bg-[#001F3F] min-h-screen flex items-center relative overflow-hidden">
        <motion.div style={{ y: yBg }} className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1519003722824-194d4455a60c?q=80&w=2075&auto=format&fit=crop" 
               className="w-full h-full object-cover opacity-30 grayscale scale-105" alt="Truck" />
          <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-[#001F3F]/20 to-[#001F3F]"></div>
        </motion.div>
        <div className="max-w-7xl mx-auto px-6 relative z-10 grid md:grid-cols-2 gap-16 items-center pt-24">
          <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.8 }}>
            <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded mb-6 inline-block uppercase tracking-[0.2em]">Established 2008</span>
            <h2 className="text-7xl md:text-9xl font-black text-white leading-[0.85] mb-8 tracking-tighter">Moving <br/> <span className="text-red-600 italic">Pakistan</span> <br/> Forward.</h2>
            <button onClick={scrollToContact} className="bg-red-600 hover:bg-red-700 text-white font-black py-5 px-12 rounded-xl shadow-2xl flex items-center gap-3 transition-all group uppercase tracking-widest text-sm">Start Your Journey <ChevronRight size={20} /></button>
          </motion.div>
          <div className="hidden md:flex flex-col gap-6 items-end">
            {[{ label: "Coverage", icon: <Globe size={20} />, text: "Major cities 24/7" }, { label: "Tracking", icon: <Zap size={20} />, text: "Live updates" }, { label: "Safety", icon: <Shield size={20} />, text: "Standardized policy" }].map((item, i) => (
              <motion.div key={i} className="bg-white/5 backdrop-blur-md border border-white/10 p-5 rounded-2xl w-72 border-l-4 border-l-red-600 shadow-xl">
                <div className="flex items-center gap-4 text-white">
                  <div className="text-red-600">{item.icon}</div>
                  <div><p className="font-bold text-sm uppercase">{item.label}</p><p className="text-white/40 text-[10px]">{item.text}</p></div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </header>

      {/* 3. ABOUT US SECTION */}
      <section id="about" className="py-32 bg-white relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-20 items-center">
          <div>
             <h4 className="text-red-600 font-black uppercase tracking-widest text-sm mb-6 flex items-center gap-3">
               <History size={18}/> Since 2008
             </h4>
             <h2 className="text-5xl md:text-6xl font-black text-[#001F3F] mb-10 leading-none tracking-tighter">
               Reliable nationwide <br/> <span className="text-red-600">Land Transport.</span>
             </h2>
             <div className="space-y-6 text-slate-600 text-lg leading-relaxed">
               <p>
                 We have been a trusted local and nationwide transport company, specializing in reliable cargo and freight movement across the country via land. With years of industry experience, we deliver efficient, secure, and timely logistics solutions.
               </p>
               <p className="font-medium text-[#001F3F]">
                 Driven by excellence, transparency, and customer satisfaction, we aim to be your reliable logistics partner for seamless and cost-effective transportation services nationwide.
               </p>
             </div>
          </div>
          <div className="bg-slate-50 p-12 rounded-[3rem] border border-slate-100 shadow-inner">
            <h5 className="text-2xl font-black text-[#001F3F] mb-6 uppercase">Our Commitment</h5>
            <p className="text-slate-600 leading-relaxed mb-8">
              Our team is committed to designing comprehensive and customized transport service plans, ensuring smooth supply chain operations for every client. From small shipments to large-scale freight, we handle every consignment with professionalism and care.
            </p>
            <div className="grid grid-cols-2 gap-4">
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                  <p className="text-red-600 font-black text-2xl mb-1">15+</p>
                  <p className="text-xs uppercase font-bold text-slate-400">Years Experience</p>
               </div>
               <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 text-center">
                  <p className="text-[#001F3F] font-black text-2xl mb-1">24/7</p>
                  <p className="text-xs uppercase font-bold text-slate-400">Ops Support</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOGO TICKER */}
      <section id="clients" className="bg-white py-16 border-y border-slate-100 overflow-hidden">
        <motion.div animate={{ x: ["0%", "-50%"] }} transition={{ duration: 25, repeat: Infinity, ease: "linear" }} className="flex gap-28">
          {[...clientLogos, ...clientLogos].map((client, i) => (
            <img key={i} src={client.img} alt={client.name} className="h-10 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0" />
          ))}
        </motion.div>
      </section>

      {/* 5. CORE SERVICES */}
      <section id="services" className="py-32 px-6 bg-[#001F3F]">
        <div className="max-w-7xl mx-auto text-center mb-24">
           <div className="h-1.5 w-24 bg-red-600 mb-6 mx-auto rounded-full"></div>
           <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">Our Core <span className="text-red-600 italic">Expertise</span></h2>
        </div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[{ title: "Cross Docking", icon: <Truck size={36}/>, desc: "Fast cargo transfer, zero dwell time." }, { title: "Logistics Projects", icon: <Zap size={36}/>, desc: "Tailored industrial solutions." }, { title: "Door to Door", icon: <Ship size={36}/>, desc: "Reliability from pickup to delivery." }, { title: "Warehousing", icon: <Briefcase size={36}/>, desc: "Secure inventory storage." }, { title: "Forklift Service", icon: <Award size={36}/>, desc: "Professional heavy-lifting." }].map((service, index) => (
            <motion.div key={index} whileHover={{ y: -15 }} className="p-12 rounded-[2.5rem] bg-white/5 border border-white/10 hover:border-red-600/50 transition-all duration-500 shadow-2xl group">
              <div className="text-red-600 mb-8 transform group-hover:scale-110 duration-500">{service.icon}</div>
              <h3 className="text-2xl font-black text-white mb-4 group-hover:text-red-500">{service.title}</h3>
              <p className="text-slate-400 group-hover:text-slate-200">{service.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 6. IMPACT STATS */}
      <section id="stats" className="py-32 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
          {[{ label: "Years Lead", value: "15+", icon: <Award size={32} className="text-red-600" /> }, { label: "City Routes", value: "100+", icon: <Globe size={32} className="text-red-600" /> }, { label: "Safe Trips", value: "50k+", icon: <CheckCircle size={32} className="text-red-600" /> }, { label: "Active Fleet", value: "200+", icon: <Users size={32} className="text-red-600" /> }].map((stat, i) => (
            <div key={i} className="group text-center">
              <div className="flex justify-center mb-6 group-hover:rotate-12 transition-transform">{stat.icon}</div>
              <h5 className="text-5xl font-black text-[#001F3F] mb-2">{stat.value}</h5>
              <p className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* 7. TRANSITION DIVIDER */}
      <section className="py-20 bg-[#001F3F] relative overflow-hidden">
        <div className="max-w-5xl mx-auto px-6 relative z-10 text-center text-white">
           <Quote size={48} className="text-red-600 mx-auto mb-8 opacity-50" />
           <h3 className="text-2xl md:text-4xl font-bold leading-tight italic tracking-tight">
             "Bridging the gap between cargo and destination <br className="hidden md:block"/> with <span className="text-red-600">Precision</span> and <span className="text-red-600">Integrity</span>."
           </h3>
        </div>
      </section>

      {/* 8. FOUNDER SECTION (UPDATED MESSAGE) */}
      <section id="founder" className="py-32 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-24 items-center">
          <div className="aspect-[4/5] bg-slate-100 rounded-2xl overflow-hidden border-b-[12px] border-red-600 shadow-2xl">
            <img src="/founder.png" alt="Founder Bilal Rafiq Khawaja" className="w-full h-full object-cover" />
          </div>
          <div>
            <h4 className="text-5xl md:text-6xl font-black text-[#001F3F] mb-8 uppercase tracking-tighter">Bilal Rafiq <span className="text-red-600">Khawaja</span></h4>
            <p className="text-2xl italic text-slate-500 leading-relaxed font-serif">
              "At our core, we believe transportation is more than movement—it is about enhancing lives, building connections, and creating experiences that truly matter."
            </p>
            <div className="mt-12 h-2 w-40 bg-red-600"></div>
            <p className="mt-8 font-bold text-[#001F3F] uppercase tracking-widest text-sm text-center md:text-left">Founder & CEO, Bilal & Co.</p>
          </div>
        </div>
      </section>

      {/* 9. THE 7 R's */}
      <section className="py-24 bg-[#000d1a] text-white">
        <div className="max-w-5xl mx-auto px-6 text-center">
          <h4 className="text-4xl font-black mb-16 italic tracking-tighter uppercase">The 7 R's Standard</h4>
          <div className="grid grid-cols-2 md:grid-cols-7 gap-6 text-center">
            {["Product", "Quantity", "Condition", "Place", "Time", "Customer", "Cost"].map((r, i) => (
              <div key={i} className="bg-white/5 border border-white/10 p-6 rounded-2xl hover:bg-red-600 transition-all group">
                <p className="text-[9px] font-black text-red-500 group-hover:text-white mb-2 uppercase tracking-widest text-center">Right</p>
                <p className="font-black text-xs uppercase text-center">{r}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10. CONTACT SECTION */}
      <section id="contact" className="py-32 px-6 bg-slate-50 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-red-600/5 blur-[120px] rounded-full pointer-events-none"></div>
        <div className="max-w-4xl mx-auto relative z-10">
          <div className="bg-white shadow-[0_30px_100px_-20px_rgba(0,0,0,0.15)] rounded-[2.5rem] overflow-hidden grid md:grid-cols-12 border border-slate-100">
            <div className="md:col-span-5 bg-[#001F3F] p-12 text-white flex flex-col justify-between">
              <div>
                <h4 className="text-3xl font-black mb-6 uppercase tracking-tight leading-none">Request <br/> <span className="text-red-600">Pricing</span></h4>
                <p className="text-blue-100/50 text-sm leading-relaxed mb-8">Ready to move? Our response time is less than 24 hours.</p>
              </div>
              <div className="space-y-6 text-xs font-bold tracking-widest uppercase">
                <p className="flex items-center gap-3"><Phone size={16} className="text-red-600"/> +92-334-3258058</p>
                <p className="flex items-center gap-3"><Mail size={16} className="text-red-600"/> Bilalcompanykhi@gmail.com</p>
                <p className="flex items-center gap-3"><MapPin size={16} className="text-red-600"/> Karachi, Pakistan</p>
              </div>
            </div>
            <form className="md:col-span-7 p-12 space-y-4 bg-white" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-2 gap-4">
                <input type="text" placeholder="Name" className="w-full p-4 bg-slate-50 border-b border-slate-200 focus:border-red-600 outline-none transition-all text-sm" />
                <input type="email" placeholder="Email" className="w-full p-4 bg-slate-50 border-b border-slate-200 focus:border-red-600 outline-none transition-all text-sm" />
              </div>
              <select className="w-full p-4 bg-slate-50 border-b border-slate-200 focus:border-red-600 outline-none transition-all text-slate-500 text-sm font-bold">
                <option value="" disabled selected>Service Type</option>
                <option value="cross-docking">Cross Docking</option>
                <option value="logistics-projects">Logistics Projects</option>
                <option value="door-to-door">Door to Door</option>
                <option value="warehousing">Warehousing</option>
              </select>
              <textarea placeholder="Cargo details..." className="w-full p-4 bg-slate-50 border-b border-slate-200 focus:border-red-600 outline-none transition-all h-28 text-sm"></textarea>
              <button className="w-full bg-red-600 text-white font-black py-4 rounded-xl hover:bg-red-700 transition-all uppercase tracking-[0.3em] shadow-lg shadow-red-900/20 text-xs">Send Inquiry</button>
            </form>
          </div>
        </div>
      </section>

      {/* 11. FOOTER */}
      <footer className="bg-[#000d1a] pt-32 pb-12 text-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-2"><h1 className="text-5xl font-black mb-10 tracking-tighter">BILAL & CO</h1><p className="text-slate-400 text-lg leading-relaxed">Nationwide logistics excellence since 2008.</p></div>
          <div><h5 className="font-black uppercase tracking-[0.2em] text-red-600 mb-10 text-[10px]">Links</h5><ul className="space-y-5 text-slate-500 font-bold text-sm"><li><a href="#about" className="hover:text-white">About Us</a></li><li><a href="#services" className="hover:text-white">Services</a></li><li><a href="#founder" className="hover:text-white">Founder</a></li></ul></div>
          <div><h5 className="font-black uppercase tracking-[0.2em] text-red-600 mb-10 text-[10px]">Contact</h5><ul className="space-y-5 text-slate-500 font-bold text-sm uppercase font-mono tracking-tighter"><li>+92-334-3258058</li><li>Karachi, Pakistan</li></ul></div>
        </div>
        <div className="max-w-7xl mx-auto px-6 pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-slate-600 text-[10px] font-black uppercase tracking-[0.4em]">
          <p>© 2026 Bilal & Co. All Rights Reserved.</p>
          <p>Created by Muhammad Ziyad</p>
        </div>
      </footer>
    </div>
  );
}