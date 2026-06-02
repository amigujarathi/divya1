"use client";
import React from 'react';
import dynamic from 'next/dynamic';
import { cn } from '@/lib/utils';
import RealismButton from '@/components/ui/shiny-borders-button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { 
  Building, Home, Layout, PaintBucket, Sofa, 
  Lightbulb, Briefcase, Ruler, Maximize,
  CheckCircle2, Star, Calendar, User
} from 'lucide-react';

// Dynamically imported to prevent SSR hydration mismatches
const SparklesCore = dynamic(
  () => import('@/components/ui/sparkles').then(m => m.SparklesCore),
  { ssr: false }
);
const RadialOrbitalTimeline = dynamic(
  () => import('@/components/ui/radial-orbital-timeline'),
  { ssr: false, loading: () => <div className="h-[600px]" /> }
);

const timelineData = [
  {
    id: 1,
    title: "Initial Consultation",
    date: "Phase 1",
    content: "Understanding your requirements, lifestyle, and design preferences.",
    category: "Planning",
    icon: Calendar,
    relatedIds: [2],
    status: "completed" as const,
    energy: 100,
  },
  {
    id: 2,
    title: "Concept & Layout Design",
    date: "Phase 2",
    content: "Creating space plans and design concepts that suit your space.",
    category: "Design",
    icon: Layout,
    relatedIds: [1, 3],
    status: "in-progress" as const,
    energy: 90,
  },
  {
    id: 3,
    title: "3D Design & Material",
    date: "Phase 3",
    content: "Visualizing your interiors with realistic designs and selecting materials.",
    category: "Design",
    icon: PaintBucket,
    relatedIds: [2, 4],
    status: "pending" as const,
    energy: 60,
  },
  {
    id: 4,
    title: "Execution & Coordination",
    date: "Phase 4",
    content: "Professional project execution with continuous supervision.",
    category: "Development",
    icon: Briefcase,
    relatedIds: [3, 5],
    status: "pending" as const,
    energy: 30,
  },
  {
    id: 5,
    title: "Final Styling & Handover",
    date: "Phase 5",
    content: "Adding finishing touches and delivering a beautiful ready space.",
    category: "Release",
    icon: CheckCircle2,
    relatedIds: [4],
    status: "pending" as const,
    energy: 10,
  },
];

const services = [
  { title: "Residential Interior Design", desc: "Complete interior design solutions for apartments, villas, and independent homes.", icon: Home },
  { title: "Modular Kitchen Design", desc: "Modern and highly functional modular kitchen layouts tailored to your lifestyle.", icon: PaintBucket },
  { title: "Bedroom & Wardrobe", desc: "Elegant bedroom interiors with customized wardrobes and storage solutions.", icon: Sofa },
  { title: "Living Room & TV Unit", desc: "Beautiful living spaces designed for comfort, style, and functionality.", icon: Layout },
  { title: "False Ceiling & Lighting", desc: "Creative ceiling designs and lighting concepts to enhance ambiance.", icon: Lightbulb },
  { title: "Space Planning", desc: "Optimizing layouts to maximize functionality and flow.", icon: Maximize },
  { title: "Turnkey Solutions", desc: "End-to-end interior execution including design, materials, and installation.", icon: Briefcase },
  { title: "Custom Furniture", desc: "Tailor-made furniture designed specifically for your space.", icon: Ruler },
];

export default function Home_Page() {
  return (
    <main className="min-h-screen bg-black text-white selection:bg-teal-500/30 relative isolate">
      
      {/* 1. Hero Section */}
      <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden">
        {/* Sparkles Background Banner */}
        <div className="w-full absolute inset-0 h-full pointer-events-none">
          <SparklesCore
            id="tsparticleshero"
            background="transparent"
            minSize={0.6}
            maxSize={1.5}
            particleDensity={100}
            className="w-full h-full"
            particleColor="#2dd4bf"
            speed={1}
          />
        </div>
        <div className="absolute inset-0 w-full h-full pointer-events-none">
          <div
            aria-hidden="true"
            className={cn(
              'pointer-events-none absolute -top-10 left-1/2 size-full -translate-x-1/2 rounded-full',
              'bg-[radial-gradient(ellipse_at_center,rgba(45,212,191,0.15),transparent_50%)]',
              'blur-[30px]',
            )}
          />
        </div>
        <div className="relative z-20 flex flex-col items-center text-center px-4 max-w-5xl mx-auto">
          <Badge variant="outline" className="mb-6 border-white/20 text-white/70 tracking-widest uppercase py-1.5 px-4 backdrop-blur-md bg-white/5">
            Crafting Elegant Living Spaces
          </Badge>
          <h1 className="md:text-6xl text-4xl lg:text-8xl font-bold bg-clip-text text-transparent bg-gradient-to-b from-neutral-50 to-neutral-500 mb-6 leading-tight">
            REVAAN INTERIORS
          </h1>
          <p className="text-xl md:text-2xl text-neutral-300 max-w-3xl mb-10 font-light">
            Designing Elegant Interiors That Reflect Your Lifestyle
          </p>
          <a href="#contact">
            <RealismButton text="Book a Free Consultation" />
          </a>
        </div>
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
          <div className="w-[1px] h-16 bg-gradient-to-b from-transparent via-white to-transparent" />
        </div>
      </section>

      {/* 2. Intro & About Us */}
      <section className="py-24 px-6 max-w-6xl mx-auto" id="about">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl md:text-5xl font-semibold mb-6">Redefining Space & Comfort</h2>
            <p className="text-neutral-400 text-lg leading-relaxed">
              Revaan Interiors is a Pune-based interior design studio specializing in residential and commercial interiors. We create thoughtfully designed spaces that combine beauty, functionality, and comfort.
            </p>
            <p className="text-neutral-400 text-lg leading-relaxed">
              Our philosophy is simple — every space should reflect the personality, lifestyle, and aspirations of the people who live in it. From compact apartments to luxurious villas, we ensure every project is handled with professionalism and attention to detail.
            </p>
          </div>
          <div className="relative h-[500px] w-full rounded-2xl overflow-hidden border border-white/10 shadow-orbital group">
            <img 
              src="https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&q=80&w=1000" 
              alt="Elegant Interior" 
              className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>
        </div>
      </section>

      {/* 3. Our Design Philosophy */}
      <section className="py-24 bg-neutral-950/50 border-y border-white/5 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="max-w-6xl mx-auto px-6 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-semibold mb-12">Our Design Philosophy</h2>
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {["Design Aesthetics", "Functionality", "Space Optimization", "Quality Materials", "Attention to Detail"].map((item, i) => (
              <div key={i} className="px-6 py-4 rounded-full border border-white/10 bg-white/5 backdrop-blur-md text-lg text-neutral-300 hover:border-teal-500/50 hover:text-white transition-all cursor-default">
                {item}
              </div>
            ))}
          </div>
          <p className="mt-12 text-xl text-neutral-400 max-w-2xl mx-auto">
            Every project is carefully designed to enhance comfort, lifestyle, and the overall living experience.
          </p>
        </div>
      </section>

      {/* 4. Core Services */}
      <section className="py-24 px-6 max-w-7xl mx-auto" id="services">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">Core Services</h2>
          <p className="text-neutral-400">Tailored solutions for every aspect of your interior.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((svc, i) => (
            <Card key={i} className="bg-white/5 border-white/10 hover:border-white/20 transition-all hover:-translate-y-1">
              <CardHeader>
                <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center mb-4 text-teal-400">
                  <svc.icon size={24} />
                </div>
                <CardTitle className="text-xl text-white">{svc.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-neutral-400">{svc.desc}</CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* 5. Design Process (Interactive Timeline) */}
      <section className="py-24 bg-transparent relative">
        <div className="text-center mb-12 relative z-20">
          <h2 className="text-3xl md:text-5xl font-semibold mb-4">Our Design Process</h2>
          <p className="text-neutral-400">A seamless journey from concept to reality.</p>
        </div>
        <div className="relative -mt-20">
          <RadialOrbitalTimeline timelineData={timelineData} />
        </div>
      </section>

      {/* 6. Cost Estimate */}
      <section className="py-24 px-6 max-w-5xl mx-auto text-center border-t border-white/10">
        <h2 className="text-3xl md:text-5xl font-semibold mb-12">Cost Estimates</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {[
            { type: "1 BHK Interior", desc: "Perfect for compact living", price: "Starting at ₹3.5L*" },
            { type: "2 BHK Interior", desc: "Ideal for small families", price: "Starting at ₹5.5L*" },
            { type: "3 BHK Interior", desc: "Luxury and space combined", price: "Starting at ₹8L*" }
          ].map((est, i) => (
            <div key={i} className="p-8 rounded-2xl bg-gradient-to-b from-white/5 to-transparent border border-white/10 hover:border-teal-500/50 transition-all">
              <h3 className="text-2xl font-semibold mb-2">{est.type}</h3>
              <p className="text-neutral-400 mb-6">{est.desc}</p>
              <div className="text-xl text-teal-400 font-mono">{est.price}</div>
            </div>
          ))}
        </div>
        <p className="text-xs text-neutral-500 mt-8">* Prices may vary based on materials, scope, and customization.</p>
      </section>

      {/* 7. Gallery & Before/After */}
      <section className="py-24 bg-neutral-950/50">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-semibold mb-12 text-center">Project Gallery</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              // Modern Indian living rooms & bedroom – no people
              "https://images.unsplash.com/photo-1631679706909-1844bbd07221?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1616137466211-f939a420be84?auto=format&fit=crop&w=600&q=80",
              "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80"
            ].map((src, i) => (
              <div key={i} className="aspect-square rounded-xl overflow-hidden group cursor-pointer border border-white/10">
                <img src={src} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" alt="Interior project" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7.5. Industries Served, Clients, & Why Choose Us */}
      <section className="py-24 px-6 max-w-7xl mx-auto text-center border-t border-white/10">
        <h2 className="text-3xl md:text-5xl font-semibold mb-12">Who We Are & Who We Serve</h2>
        <div className="grid lg:grid-cols-3 gap-12">
          {/* Industries Served */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-teal-500/50 transition-colors">
            <h3 className="text-2xl font-bold mb-6 text-white text-left flex items-center gap-2"><Building className="text-teal-400" /> Industries Served</h3>
            <ul className="space-y-4 text-left">
              {[
                "Residential Apartments", "Villas & Bungalows", 
                "Builder Show Flats", "Office Spaces", 
                "Retail Stores", "Cafes & Restaurants"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-neutral-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
          
          {/* Why Choose Us */}
          <div className="bg-gradient-to-b from-teal-900/20 to-black border border-teal-500/30 rounded-3xl p-8 hover:border-teal-500/80 transition-colors">
            <h3 className="text-2xl font-bold mb-6 text-white text-left flex items-center gap-2"><Star className="text-teal-400" /> Why Choose Us</h3>
            <ul className="space-y-4 text-left">
              {[
                "Personalized design solutions", 
                "Functional and elegant interiors", 
                "Professional project execution", 
                "High attention to detail",
                "Transparent communication with clients",
                "Strong focus on quality materials"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-neutral-300">
                  <CheckCircle2 size={16} className="text-teal-400 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>

          {/* Our Clients */}
          <div className="bg-white/5 border border-white/10 rounded-3xl p-8 hover:border-teal-500/50 transition-colors">
            <h3 className="text-2xl font-bold mb-6 text-white text-left flex items-center gap-2"><User className="text-teal-400" /> Our Clients</h3>
            <ul className="space-y-4 text-left">
              {[
                "Residential Homeowners in Pune", "Apartment Owners", 
                "Builders & Developers", "Office Owners"
              ].map((item, i) => (
                <li key={i} className="flex items-center gap-3 text-neutral-300">
                  <div className="w-1.5 h-1.5 rounded-full bg-teal-500 shrink-0" /> {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 8. Team & Testimonials */}
      <section className="py-24 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-20">
          {/* Team */}
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold mb-8">Meet the Founder</h2>
            <div className="flex gap-6 items-start">
              <div className="w-32 h-32 rounded-full overflow-hidden border-2 border-white/20 shrink-0 bg-neutral-800">
                <img src="/founder.jpg" alt="Divya Gujrathi" className="w-full h-full object-cover"/>
              </div>
              <div>
                <h3 className="text-2xl font-bold mb-1">Divya Gujrathi</h3>
                <p className="text-teal-400 font-medium mb-4">Founder & Interior Designer</p>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Divya is the creative mind behind Revaan Interiors. With a strong passion for design and attention to detail, she specializes in creating interiors that are both aesthetically beautiful and highly functional. Her approach focuses on understanding the client’s lifestyle and translating their vision into elegant, practical spaces.
                </p>
              </div>
            </div>
            
            <div className="mt-12">
              <h4 className="text-lg font-semibold mb-4 text-white/80">Management Team</h4>
              <ul className="space-y-3 text-neutral-400">
                <li className="flex items-center gap-2"><User size={16}/> Founder & Creative Director - Divya Gujrathi</li>
                <li className="flex items-center gap-2"><Briefcase size={16}/> Project Execution Team</li>
                <li className="flex items-center gap-2"><Layout size={16}/> Design & Planning Team</li>
                <li className="flex items-center gap-2"><Building size={16}/> Site Coordination Team</li>
              </ul>
            </div>
          </div>

          {/* Testimonials */}
          <div>
            <h2 className="text-3xl md:text-5xl font-semibold mb-8">Client Reviews</h2>
            <div className="space-y-6">
              {[
                "Revaan Interiors designed our home beautifully. The design was elegant, practical and completed on time.",
                "Very professional service and excellent design ideas. Highly recommended.",
                "Divya understood our requirements perfectly and transformed our space wonderfully."
              ].map((review, i) => (
                <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10 relative">
                  <div className="flex gap-1 text-yellow-500 mb-3">
                    {[...Array(5)].map((_, j) => <Star key={j} size={16} fill="currentColor" />)}
                  </div>
                  <p className="text-neutral-300 italic">"{review}"</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 9. Contact Section */}
      <section id="contact" className="py-24 border-t border-white/10 bg-neutral-950/50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-6xl font-bold mb-8">Ready to transform your space?</h2>
          <p className="text-xl text-neutral-400 mb-12">
            Book a free consultation today and let's bring your vision to life.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8 text-left max-w-2xl mx-auto bg-black p-8 rounded-3xl border border-white/10 shadow-xl shadow-teal-500/5">
            <div>
              <h3 className="text-xl font-bold mb-4">Revaan Interiors</h3>
              <p className="text-neutral-400 mb-2">Founder: Divya Gujrathi</p>
              <a href="mailto:revaaninteriors@gmail.com" className="text-teal-400 hover:underline block mb-2">revaaninteriors@gmail.com</a>
              <p className="text-neutral-400 mb-1">+91-9175711826</p>
              <p className="text-neutral-400">+91-8421836914</p>
            </div>
            <div>
              <h3 className="text-xl font-bold mb-4">Visit Us</h3>
              <p className="text-neutral-400 leading-relaxed">
                Panache – Prasanna Developers<br/>
                108/1/2, On Indira College & Vidya Valley School Road<br/>
                Near Bhumkar Chowk<br/>
                Wakad, Pune – 411033<br/>
                Maharashtra, India
              </p>
            </div>
          </div>
          
          <div className="mt-16">
            <a href="https://instagram.com/revaaninteriors" target="_blank" rel="noreferrer" className="text-neutral-400 hover:text-white transition-colors">
              Follow us on Instagram @revaaninteriors
            </a>
          </div>
        </div>
      </section>

    </main>
  );
}
