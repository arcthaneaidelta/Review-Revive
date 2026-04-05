"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { LayoutDashboard, MessageSquare, AlertCircle, LogOut, Search, Star } from "lucide-react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Input } from "@/components/ui/input";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const [mounted, setMounted] = useState(false);
  const [isAuthenticating, setIsAuthenticating] = useState(true);

  useEffect(() => {
    const session = localStorage.getItem("reviewrevive_session");
    if (!session) {
      router.push("/login"); // Client guard
    } else {
      setMounted(true);
      // Artificial premium loading delay to highlight the loading experience
      setTimeout(() => setIsAuthenticating(false), 1500);
    }
  }, [router]);

  if (!mounted || isAuthenticating) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-background">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4 }}
          className="flex flex-col items-center gap-8"
        >
          <div className="relative flex items-center justify-center w-24 h-24">
            {/* Outer spinning ring */}
            <div className="absolute inset-0 border-t-2 border-l-2 border-primary/80 rounded-full animate-spin" style={{ animationDuration: '1.2s' }} />
            {/* Inner reverse spinning ring */}
            <div className="absolute inset-3 border-b-2 border-r-2 border-primary/40 rounded-full animate-spin" style={{ animationDuration: '2s', animationDirection: 'reverse' }} />
            {/* Center Logo */}
            <Star className="w-8 h-8 fill-primary text-primary" />
          </div>
          <div className="flex flex-col items-center gap-2">
            <h2 className="text-lg font-bold text-white tracking-widest">ReviewRevive</h2>
            <p className="text-xs font-bold text-primary uppercase tracking-[0.3em] animate-pulse">
              Initializing Command Center...
            </p>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col md:flex-row font-sans">
      {/* Sidebar Navigation */}
      <motion.aside 
        initial={{ x: -200, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full md:w-64 border-b md:border-b-0 md:border-r border-border-light bg-[#0f0f11] flex flex-col shrink-0 h-auto md:h-screen sticky top-0"
      >
        <div className="p-6 pb-2">
          <Link href="/dashboard" className="flex items-center gap-2 font-bold text-xl tracking-tight text-white mb-8">
            <Star className="w-6 h-6 fill-primary text-primary" />
            ReviewRevive
          </Link>
          <div className="text-xs font-semibold text-muted uppercase tracking-wider mb-4 px-3">Overview</div>
        </div>
        
        <nav className="flex-1 px-4 space-y-1 mt-1 text-sm font-medium">
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg bg-surface-hover text-foreground shadow-sm">
            <LayoutDashboard className="w-4 h-4 text-muted" /> Dashboard
          </Link>
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted hover:text-foreground hover:bg-surface transition-colors">
            <MessageSquare className="w-4 h-4" /> All Reviews
          </Link>
          <Link href="/dashboard" className="flex items-center gap-3 px-3 py-2.5 rounded-lg text-muted hover:text-foreground hover:bg-surface transition-colors">
            <AlertCircle className="w-4 h-4" /> Issues
          </Link>
        </nav>
        
        <div className="p-4 mt-auto">
          <div className="p-3 mb-2 rounded-xl bg-surface border border-border-light flex items-center gap-3">
            <div className="w-9 h-9 rounded-md bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">A</div>
            <div>
              <div className="text-sm font-semibold text-white">Admin User</div>
              <div className="text-xs text-muted">admin@demo.com</div>
            </div>
          </div>
          <button 
            onClick={() => {
              localStorage.removeItem("reviewrevive_session");
              router.push("/");
            }}
            className="flex items-center gap-3 w-full px-3 py-2 rounded-lg text-muted hover:text-white transition-colors text-sm font-medium mb-2"
          >
            <LogOut className="w-4 h-4" /> Sign Out
          </button>
        </div>
      </motion.aside>

      {/* Main Content Area */}
      <main className="flex-1 relative flex flex-col md:h-screen bg-background overflow-hidden">
        {/* Top Header */}
        <header className="flex items-center justify-between p-6 md:px-10 md:py-8 shrink-0">
           <h1 className="text-2xl font-bold tracking-tight text-white font-serif">Command Center</h1>
           <div className="relative hidden sm:block w-64">
             <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
             <Input 
               placeholder="Search reviews..." 
               className="pl-9 bg-[#111113] border-border-light focus-visible:ring-primary focus-visible:border-primary text-sm h-10 rounded-lg shadow-sm"
             />
           </div>
        </header>

        {/* Scrollable Page Content */}
        <div className="flex-1 overflow-y-auto p-6 md:px-10 pt-0 pb-10">
            {children}
        </div>
      </main>
    </div>
  );
}
