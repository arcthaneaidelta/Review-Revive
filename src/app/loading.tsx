"use client";

import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-background/80 backdrop-blur-sm">
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.3 }}
        className="flex flex-col items-center gap-4"
      >
        <div className="relative flex items-center justify-center w-16 h-16">
          <div className="absolute inset-0 border-t-2 border-primary rounded-full animate-spin" />
          <div className="w-6 h-6 rounded-sm bg-primary/20 backdrop-blur-md" />
        </div>
        <p className="text-sm font-medium text-muted uppercase tracking-widest animate-pulse">
          Loading Data...
        </p>
      </motion.div>
    </div>
  );
}
