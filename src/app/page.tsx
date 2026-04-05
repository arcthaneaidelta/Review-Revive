"use client";

import { motion, useScroll, useTransform, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Star, BarChart3, MessageSquareText, ShieldCheck, Zap, Globe, Cpu, Sparkles } from "lucide-react";
import Link from "next/link";
import { useRef, useState, useEffect } from "react";

export default function Home() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isBooting, setIsBooting] = useState(true);

  useEffect(() => {
    // Artificial 2-second splash screen effect
    const timer = setTimeout(() => setIsBooting(false), 2000);
    return () => clearTimeout(timer);
  }, []);
  
  // Parallax effects
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });
  
  const y1 = useTransform(scrollYProgress, [0, 1], [0, 300]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);

  return (
    <div ref={containerRef} className="relative min-h-screen bg-background text-foreground font-sans selection:bg-primary/30">
      
      {/* Global Boot sequence loading screen */}
      <AnimatePresence>
        {isBooting && (
          <motion.div
            initial={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-[#09090b]"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col items-center gap-8"
            >
              <div className="relative flex items-center justify-center w-24 h-24">
                <div className="absolute inset-0 border-t-2 border-l-2 border-primary/80 rounded-full animate-spin" style={{ animationDuration: '1.2s' }} />
                <div className="absolute inset-3 border-b-2 border-r-2 border-primary/40 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
                <Star className="w-6 h-6 fill-primary text-primary" />
              </div>
              <div className="flex flex-col items-center gap-3">
                 <h1 className="text-xl font-bold tracking-widest text-white">ReviewRevive</h1>
                 <div className="h-1 w-40 bg-[#1f1f22] rounded-full overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: "100%" }}
                        transition={{ duration: 1.8, ease: "easeInOut" }}
                        className="h-full bg-primary"
                     />
                 </div>
                 <p className="text-[10px] font-bold text-primary/60 uppercase tracking-[0.3em] mt-1">Booting Sequence...</p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Background gradients */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-[-10%] right-[-5%] w-[600px] h-[600px] bg-primary/5 rounded-full blur-[150px]" />
        <div className="absolute bottom-[-10%] left-[-5%] w-[800px] h-[800px] bg-primary/5 rounded-full blur-[180px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 border-b border-border-light bg-[#09090b]/80 backdrop-blur-xl transition-all">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="font-bold text-xl tracking-tight flex items-center gap-2 text-white">
            <Star className="w-5 h-5 fill-primary text-primary" />
            ReviewRevive.
          </div>
          <div className="hidden md:flex gap-8 text-sm font-semibold text-muted">
            <Link href="#features" className="hover:text-primary transition-colors">Features</Link>
            <Link href="#how-it-works" className="hover:text-primary transition-colors">How it works</Link>
            <Link href="#pricing" className="hover:text-primary transition-colors">Pricing</Link>
          </div>
          <div className="flex items-center gap-4">
            <Link href="/login">
              <Button variant="ghost" size="sm" className="hidden sm:inline-flex font-semibold">Sign In</Button>
            </Link>
            <Link href="/login">
              <Button variant="primary" size="sm" className="font-semibold shadow-primary/20">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative z-10 pt-48 pb-32 px-6 max-w-7xl mx-auto flex flex-col items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ y: y1 }}
          className="max-w-4xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-primary/30 bg-primary/5 mb-8 text-xs font-bold text-primary uppercase tracking-widest shadow-[0_0_15px_rgba(234,179,8,0.1)]">
            <Sparkles className="w-3.5 h-3.5" />
            The Future of Reputation Management
          </div>
          
          <h1 className="text-5xl md:text-7xl font-bold tracking-tight text-white mb-8 leading-[1.15]">
            Command Your Brand's <br /> <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-amber-200">Digital Legacy.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted max-w-2xl mx-auto mb-12 font-medium">
            AI-powered response generation, deep sentiment analytics, and seamless review management for high-end enterprises prioritizing their digital presence.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login">
              <Button size="lg" className="w-full sm:w-auto gap-2 text-base h-14 px-8 shadow-primary/20">
                Enter Command Center <ArrowRight className="w-4 h-4 text-black" />
              </Button>
            </Link>
          </div>
        </motion.div>

        {/* Hero Visual Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full max-w-5xl mt-32 relative"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10 translate-y-12" />
          <div className="relative rounded-xl border border-border-light bg-[#141415] shadow-2xl overflow-hidden p-2 ring-1 ring-white/5">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-border-light bg-[#0f0f11] rounded-t-lg">
              <div className="w-3 h-3 rounded-full bg-border-light" />
              <div className="w-3 h-3 rounded-full bg-border-light" />
              <div className="w-3 h-3 rounded-full bg-border-light" />
            </div>
            <div className="p-8 bg-[#0a0a0c] min-h-[300px] flex items-center justify-center">
                <div className="w-full max-w-2xl bg-surface border border-border-light rounded-xl p-5 shadow-xl">
                   <div className="flex justify-between items-center border-b border-border-light pb-4 mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold">JD</div>
                         <div>
                            <div className="text-sm font-bold text-white">Jonathan Doe</div>
                            <div className="flex gap-1 text-primary mt-1">
                               {[1,2,3,4,5].map(i=><Star key={i} className="w-3 h-3 fill-current"/>)}
                            </div>
                         </div>
                      </div>
                      <div className="text-xs font-bold text-success bg-success/10 px-2 py-1 rounded">POSITIVE</div>
                   </div>
                   <div className="mb-4">
                      <div className="h-3 w-full bg-[#1f1f22] rounded-md mb-2" />
                      <div className="h-3 w-4/5 bg-[#1f1f22] rounded-md mb-2" />
                      <div className="h-3 w-2/3 bg-[#1f1f22] rounded-md" />
                   </div>
                   <div className="bg-[#1a1a1c] p-3 rounded-lg border border-primary/20 flex items-center gap-3">
                      <Sparkles className="w-4 h-4 text-primary shrink-0" />
                      <div className="text-xs text-muted">AI generated the perfect personalized response outlining your loyalty program instantly.</div>
                   </div>
                </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Features Section */}
      <section id="features" className="relative z-10 py-32 border-t border-border-light bg-[#0a0a0c]">
         <div className="max-w-7xl mx-auto px-6">
            <div className="text-center mb-20">
               <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">Engineered for Excellence</h2>
               <p className="text-muted max-w-2xl mx-auto">We've built a suite of powerful tools designed specifically to maintain and scale your online reputation effortlessly.</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
               {[
                  { icon: <Cpu className="w-6 h-6 text-primary"/>, title: "Context-Aware AI", desc: "Our models don't just generate generic replies; they understand context, specific complaints, and brand voice." },
                  { icon: <Globe className="w-6 h-6 text-primary"/>, title: "Multi-Location Sync", desc: "Manage hundreds of store locations from a single synchronized command center seamlessly." },
                  { icon: <ShieldCheck className="w-6 h-6 text-primary"/>, title: "Brand Protection", desc: "Immediate notifications for critical reviews. Mitigate PR disasters before they gain traction." },
                  { icon: <BarChart3 className="w-6 h-6 text-primary"/>, title: "Advanced Analytics", desc: "Track aggregate sentiment trends over time to see exactly how your operations impact customer satisfaction." },
                  { icon: <Zap className="w-6 h-6 text-primary"/>, title: "Real-time Processing", desc: "Reviews are synced in real-time, meaning your response times drop from days to minutes." },
                  { icon: <MessageSquareText className="w-6 h-6 text-primary"/>, title: "Omnichannel Engagement", desc: "Google, Yelp, TripAdvisor, and more. Reply to your customers wherever they choose to review." }
               ].map((feature, idx) => (
                  <motion.div 
                     key={idx}
                     initial={{ opacity: 0, y: 20 }}
                     whileInView={{ opacity: 1, y: 0 }}
                     transition={{ duration: 0.5, delay: idx * 0.1 }}
                     viewport={{ once: true }}
                     className="p-8 rounded-2xl bg-surface border border-border-light hover:border-primary/40 transition-colors group"
                  >
                     <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:bg-primary/20 transition-colors">
                        {feature.icon}
                     </div>
                     <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                     <p className="text-muted leading-relaxed text-sm">{feature.desc}</p>
                  </motion.div>
               ))}
            </div>
         </div>
      </section>

      {/* CTA Footer Section */}
      <footer className="relative z-10 border-t border-border-light bg-[#09090b] py-20 pb-10 overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-5 pointer-events-none" />
         <div className="max-w-4xl mx-auto px-6 text-center mb-20 relative z-10">
            <h2 className="text-4xl font-bold text-white mb-8">Ready to Elevate Your Standards?</h2>
            <Link href="/login">
               <Button size="lg" className="h-14 px-10 text-lg shadow-primary/20">
                  Begin Free Trial
               </Button>
            </Link>
         </div>
         
         <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-border-light flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="font-bold tracking-tight flex items-center gap-2 text-white">
               <Star className="w-4 h-4 fill-primary text-primary" /> ReviewRevive.
            </div>
            <div className="text-sm font-medium text-muted">
               &copy; {new Date().getFullYear()} ReviewRevive Inc. All rights reserved.
            </div>
         </div>
      </footer>
    </div>
  );
}
