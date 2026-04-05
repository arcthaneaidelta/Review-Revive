"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from "@/components/ui/card";
import { Loader2, Star } from "lucide-react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    // Mock API Call delay
    await new Promise((resolve) => setTimeout(resolve, 1000));

    if (email === "admin@demo.com" && password === "admin123") {
      // Set fake token
      localStorage.setItem("reviewrevive_session", "authenticated");
      router.push("/dashboard");
    } else {
      setError("Invalid credentials. Try admin@demo.com / admin123");
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative overflow-hidden bg-background">
      <div className="absolute inset-0 pointer-events-none z-0">
         <div className="absolute top-[20%] left-[20%] w-[400px] h-[400px] bg-primary/5 rounded-full blur-[100px]" />
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="w-full max-w-md p-6 relative z-10"
      >
        <Link href="/" className="flex items-center gap-2 justify-center mb-8 hover:opacity-80 transition-opacity text-white">
           <Star className="w-6 h-6 fill-primary text-primary" />
           <span className="font-bold tracking-tight text-xl">ReviewRevive.</span>
        </Link>
        <Card className="border-border-light shadow-2xl bg-surface/80 backdrop-blur-xl">
          <CardHeader>
            <CardTitle className="text-2xl font-bold text-center mt-2 text-white">Welcome back</CardTitle>
            <p className="text-center text-sm text-muted mt-2">Sign in to your premium dashboard</p>
          </CardHeader>
          <form onSubmit={handleLogin}>
            <CardContent className="space-y-4">
              {error && (
                <div className="p-3 rounded-md bg-danger/10 text-danger text-sm border border-danger/20 text-center">
                  {error}
                </div>
              )}
              <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Email</label>
                <Input 
                  type="email" 
                  required 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@demo.com" 
                />
              </div>
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="text-sm font-medium text-foreground">Password</label>
                  <a href="#" className="text-xs text-primary hover:underline">Forgot password?</a>
                </div>
                <Input 
                  type="password" 
                  required 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="admin123" 
                />
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4 mt-2">
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                {isLoading ? "Signing In..." : "Sign In"}
              </Button>
              <div className="text-center text-sm text-muted">
                Don&apos;t have an account? <span className="text-primary cursor-pointer hover:underline">Request access</span>
              </div>
            </CardFooter>
          </form>
        </Card>
      </motion.div>
    </div>
  );
}
