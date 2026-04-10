"use client";
import React from 'react';
import { motion } from 'framer-motion';
import { Truck, Globe, Shield, ChevronRight, Phone, Mail, MapPin, CheckCircle } from 'lucide-react';

export default function BilalCoRedBlue() {
  return (
    <div className="min-h-screen bg-white font-sans text-slate-900 selection:bg-red-100">
      
      {/* 1. RED & BLUE NAVIGATION */}
      <nav className="bg-white border-b-4 border-red-600 p-5 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-center gap-2">
           <img src="/logo.png" alt="Bilal & Co Logo" className="h-10 w-auto" />
            <h1 className="text-2xl font-black text-[#001F3F]">BILAL & CO</h1>
          </motion.div>
      <div className="hidden md:flex gap-8 items-center text-xs font-bold uppercase tracking-widest text-[#001F3F]">
  <a href="#services" className="hover:text-red-600 transition-colors">Services</a>
  {/* Added Clients Link Below */}
  <a href="#clients" className="hover:text-red-600 transition-colors">Clients</a>
  <a href="#about" className="hover:text-red-600 transition-colors">Founder</a>
  <motion.button 
    whileHover={{ scale: 1.05, backgroundColor: '#BE123C' }}
    className="bg-red-600 text-white px-6 py-2.5 rounded-md shadow-lg shadow-red-200"
  >
    Get Quote
  </motion.button>
</div>
        </div>
      </nav>

      {/* 2. HERO SECTION (RED ACCENTS) */}
      <header className="bg-[#001F3F] py-28 px-6 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-red-600/10 skew-x-12 transform translate-x-20"></div>
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 items-center gap-12 relative z-10">
          <motion.div initial={{ x: -50, opacity: 0 }} animate={{ x: 0, opacity: 1 }}>
            <span className="bg-red-600 text-white text-[10px] font-bold px-3 py-1 rounded mb-6 inline-block uppercase tracking-[0.2em]">Established 2008</span>
            <h2 className="text-5xl md:text-7xl font-black text-white leading-tight mb-6">
              Moving <span className="text-red-600">Pakistan</span> Forward.
            </h2>
            <p className="text-xl text-blue-100/70 mb-10 max-w-lg">
              Reliable nationwide logistics and freight solutions tailored to your business needs.
            </p>
            <div className="flex gap-4">
              <button className="bg-red-600 hover:bg-red-700 text-white font-bold py-4 px-8 rounded-lg shadow-xl flex items-center gap-2 transition-all">
                Our Services <ChevronRight size={20}/>
              </button>
            </div>
          </motion.div>
        </div>
      </header>

      {/* 3. PARTNER LOGO TICKER (WITH IMAGES) */}
      <section id="clients" className="bg-white py-16 border-y border-slate-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 mb-12">
          <div className="flex items-center gap-4">
            <div className="h-1 w-12 bg-red-600"></div>
            <h4 className="text-2xl font-black text-[#001F3F] uppercase tracking-tighter">
              Our Prestigious Clients
            </h4>
          </div>
        </div>

        <motion.div 
          animate={{ x: [0, -2000] }}
          transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
          className="flex whitespace-nowrap gap-20 items-center opacity-70 hover:opacity-100 transition-opacity"
        >
          {[
             { name: "NLC", img: "/logo-nlc.png" },
             { name: "Indus Dyeing", img: "/logo-indus.png" },
             { name: "Louis Dreyfus", img: "/logo-ldc.png" },
             { name: "Nagina Group", img: "/logo-nagina.png" },
             { name: "Moiz Textile", img: "/logo-moiz.png" },
             { name: "Samira Fabrics", img: "/logo-samira.png" },
             { name: "Hellman", img: "/logo-hellman.png" }
          ].map((client, i) => (
            <div key={i} className="flex items-center justify-center min-w-48">
              <img 
                src={client.img} 
                alt={client.name} 
                className="h-16 w-auto grayscale hover:grayscale-0 transition-all object-contain"
              />
            </div>
          ))}
        </motion.div>
      </section>

      {/* 4. FOUNDER'S MESSAGE (RED ACCENTS) */}
      <section id="about" className="py-24 px-6 bg-white">
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-20 items-center">
          <div className="relative">
            <div className="aspect-square bg-slate-100 rounded-2xl overflow-hidden border-b-8 border-red-600 shadow-2xl">
              <img src="/founder.png" 
    alt="Founder Bilal Rafiq Khawaja" 
    className="w-full h-full object-cover" 
  />
  
            </div>
          </div>
          <div>
            <h3 className="text-red-600 font-bold uppercase tracking-widest text-sm mb-4">Founder's Vision</h3>
            <h4 className="text-5xl font-black text-[#001F3F] mb-8">Bilal Rafiq Khawaja</h4>
            <p className="text-2xl italic text-slate-600 leading-relaxed font-serif">
              "At our core, we believe transportation is more than movement—it is about enhancing lives, building connections, and creating experiences that truly matter."
            </p>
            <div className="mt-10 h-2 w-32 bg-red-600"></div>
          </div>
        </div>
      </section>

      {/* 5. THE 7 R's JOURNEY (RED DOTS) */}
      <section className="py-24 bg-slate-900 text-white">
        <div className="max-w-5xl mx-auto px-6">
          <div className="text-center mb-20">
            <h4 className="text-5xl font-black mb-4 italic">The 7 R's Standard</h4>
            <div className="h-1 w-20 bg-red-600 mx-auto"></div>
          </div>
          <div className="grid md:grid-cols-7 gap-4">
            {["Product", "Quantity", "Condition", "Place", "Time", "Customer", "Cost"].map((r, i) => (
              <div key={i} className="group cursor-default">
                <div className="bg-white/5 border border-white/10 p-6 rounded-xl text-center hover:bg-red-600 transition-all">
                  <p className="text-[10px] font-bold text-red-500 group-hover:text-white mb-1 uppercase">Right</p>
                  <p className="font-black text-sm uppercase">{r}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


{/* 2. CORE SERVICES SECTION - NEW THEME & ANIMATION */}
<section id="services" className="py-24 px-6 bg-gradient-to-b from-[#000d1a] to-[#001F3F] relative overflow-hidden">
  {/* Background Decorative Glow */}
  <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-red-600/10 blur-[120px] rounded-full -mr-64 -mt-64"></div>
  
  <div className="max-w-7xl mx-auto relative z-10">
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="flex flex-col mb-20 text-center items-center"
    >
      <div className="h-1.5 w-24 bg-red-600 mb-6"></div>
      <h2 className="text-5xl md:text-7xl font-black text-white uppercase tracking-tighter">
        Our Core <span className="text-red-600 italic">Services</span>
      </h2>
      <p className="text-slate-400 mt-4 max-w-2xl text-lg">
        Tailored logistics solutions designed for speed, safety, and efficiency.
      </p>
    </motion.div>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { 
          title: "Cross Docking", 
          desc: "Streamlining your supply chain by moving products directly from incoming to outgoing trailers with zero storage delay." 
        },
        { 
          title: "Logistics Projects", 
          desc: "Specialized handling for complex industrial projects requiring meticulous planning and heavy-duty transport." 
        },
        { 
          title: "Door to Door Service", 
          desc: "Hassle-free shipping from your warehouse directly to the client's doorstep with full tracking and security." 
        },
        { 
          title: "Warehousing", 
          desc: "Smart, secure, and climate-controlled storage solutions to keep your inventory ready for rapid distribution." 
        },
        { 
          title: "Forklift Service", 
          desc: "Expert machinery and certified operators for safe, rapid loading and unloading of heavy industrial cargo." 
        }
      ].map((service, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: index * 0.1 }}
          whileHover={{ y: -10, scale: 1.02 }}
          className="group relative p-8 rounded-3xl bg-white/5 border border-white/10 hover:border-red-600/50 transition-all duration-300 shadow-2xl backdrop-blur-sm"
        >
          {/* Subtle Numbering */}
          <span className="absolute top-6 right-8 text-white/5 text-6xl font-black group-hover:text-red-600/10 transition-colors">
            0{index + 1}
          </span>

          <h3 className="text-2xl font-extrabold text-white mb-4 group-hover:text-red-600 transition-colors">
            {service.title}
          </h3>
          <p className="text-slate-400 group-hover:text-slate-200 transition-colors leading-relaxed">
            {service.desc}
          </p>
          
          <div className="mt-6 flex items-center gap-2 text-red-600 font-bold text-sm uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
            Learn More <span>→</span>
          </div>
        </motion.div>
      ))}
    </div>
  </div>
</section>
      {/* 6. CONTACT (RED FORM) */}
      <section className="py-24 px-6 max-w-4xl mx-auto">
        <div className="bg-white shadow-2xl rounded-3xl overflow-hidden border border-slate-100 grid md:grid-cols-5">
           <div className="md:col-span-2 bg-red-600 p-12 text-white">
              <h4 className="text-3xl font-bold mb-8">Get In Touch</h4>
              <div className="space-y-6 text-sm">
                <p className="flex items-center gap-3"><MapPin size={20}/> Karachi, Pakistan</p>
                <p className="flex items-center gap-3"><Phone size={20}/> +92-334-3258058</p>
                <p className="flex items-center gap-3"><Mail size={20}/> Bilalcompanykhi@gmail.com</p>
              </div>
           </div>
           <form className="md:col-span-3 p-12 space-y-4">
              <input type="text" placeholder="Full Name" className="w-full p-4 bg-slate-50 rounded-lg outline-none focus:ring-2 focus:ring-red-600" />
              <input type="email" placeholder="Email" className="w-full p-4 bg-slate-50 rounded-lg outline-none focus:ring-2 focus:ring-red-600" />
              <textarea placeholder="Cargo Details" className="w-full p-4 bg-slate-50 rounded-lg h-32 outline-none focus:ring-2 focus:ring-red-600"></textarea>
              <button className="w-full bg-[#001F3F] text-white font-bold py-4 rounded-lg hover:bg-red-600 transition-all">Submit Inquiry</button>
           </form>
        </div>
      </section>
    </div>
  );
}