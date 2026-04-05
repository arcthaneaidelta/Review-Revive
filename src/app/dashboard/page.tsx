"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Sparkles, Copy, Check, Loader2, MessageSquare, Clock, TrendingUp, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Review {
  id: string;
  authorName: string;
  rating: number;
  text: string;
  time: string;
  profilePhotoUrl: string;
  sentiment: "positive" | "negative" | "neutral";
  reply: string | null;
}

export default function DashboardPage() {
  const [reviews, setReviews] = useState<Review[]>([]);
  const [loading, setLoading] = useState(true);
  const [generatingFor, setGeneratingFor] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const fetchReviews = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/reviews");
      const data = await res.json();
      setReviews(data.reviews);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleGenerateReply = async (review: Review) => {
    setGeneratingFor(review.id);
    try {
      const res = await fetch("/api/reply", {
        method: "POST",
        body: JSON.stringify({ reviewText: review.text, rating: review.rating }),
      });
      const data = await res.json();
      
      setReviews((prev) => 
        prev.map((r) => r.id === review.id ? { ...r, reply: data.reply } : r)
      );
    } catch (error) {
      console.error(error);
    } finally {
      setGeneratingFor(null);
    }
  };

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard.writeText(text);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const pendingCount = reviews.filter(r => !r.reply).length;
  const avgRating = reviews.length ? (reviews.reduce((acc, r) => acc + r.rating, 0) / reviews.length).toFixed(1) : "0.0";
  const positivePerc = reviews.length ? Math.round((reviews.filter(r => r.rating >= 4).length / reviews.length) * 100) : 0;

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      
      {/* Metric Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
         <div className="p-5 rounded-2xl bg-surface border border-border-light shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <span className="text-sm font-medium text-muted">Total Reviews</span>
               <div className="w-8 h-8 rounded-lg bg-surface-hover flex items-center justify-center">
                 <MessageSquare className="w-4 h-4 text-primary" />
               </div>
            </div>
            <div className="text-3xl font-bold text-white">{reviews.length > 0 ? reviews.length : "-"}</div>
         </div>
         <div className="p-5 rounded-2xl bg-surface border border-border-light shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <span className="text-sm font-medium text-muted">Average Rating</span>
               <div className="w-8 h-8 rounded-lg bg-surface-hover flex items-center justify-center">
                 <Star className="w-4 h-4 text-primary fill-primary" />
               </div>
            </div>
            <div className="text-3xl font-bold text-white">{avgRating}</div>
         </div>
         <div className="p-5 rounded-2xl bg-surface border border-border-light shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <span className="text-sm font-medium text-muted">Pending Replies</span>
               <div className="w-8 h-8 rounded-lg bg-danger/10 flex items-center justify-center">
                 <Clock className="w-4 h-4 text-danger" />
               </div>
            </div>
            <div className="text-3xl font-bold text-white">{pendingCount > 0 ? pendingCount : "-"}</div>
         </div>
         <div className="p-5 rounded-2xl bg-surface border border-border-light shadow-sm flex flex-col justify-between h-32">
            <div className="flex justify-between items-start">
               <span className="text-sm font-medium text-muted">Positive Sentiment</span>
               <div className="w-8 h-8 rounded-lg bg-success/10 flex items-center justify-center">
                 <TrendingUp className="w-4 h-4 text-success" />
               </div>
            </div>
            <div className="text-3xl font-bold text-success">{positivePerc}%</div>
         </div>
      </div>

      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mt-8">
        <h2 className="text-xl font-bold text-white font-serif">Recent Reviews</h2>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border-light bg-surface text-sm text-foreground hover:bg-surface-hover">
            All Sentiment <ChevronDown className="w-3 h-3 text-muted" />
          </button>
          <button className="flex items-center gap-2 px-3 py-1.5 rounded-md border border-border-light bg-surface text-sm text-foreground hover:bg-surface-hover">
            All Status <ChevronDown className="w-3 h-3 text-muted" />
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center items-center h-40 text-muted">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
      ) : (
        <div className="space-y-4">
          <AnimatePresence>
            {reviews.map((review, idx) => (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.05 }}
                className="p-5 md:p-6 rounded-xl border border-border-light bg-surface shadow-sm"
              >
                <div className="flex flex-col md:flex-row gap-6 md:gap-8 justify-between">
                  {/* Left Column: Author info */}
                  <div className="w-full md:w-1/4 shrink-0">
                     <div className="flex items-center gap-3 mb-2">
                        <img src={review.profilePhotoUrl} alt={review.authorName} className="w-10 h-10 rounded-lg bg-surface-hover" />
                        <div>
                           <div className="font-semibold text-sm text-white">{review.authorName}</div>
                           <div className="text-xs text-muted">{review.time}</div>
                        </div>
                     </div>
                     <div className="flex gap-0.5 mt-2">
                        {[1, 2, 3, 4, 5].map((s) => (
                           <Star key={s} className={`w-3.5 h-3.5 ${s <= review.rating ? "fill-primary text-primary" : "text-border-light"}`} />
                        ))}
                     </div>
                     <div className={`mt-3 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${
                        review.sentiment === 'negative' ? 'bg-danger/10 text-danger' :
                        review.sentiment === 'positive' ? 'bg-success/10 text-success' : 'bg-surface-hover text-muted'
                     }`}>
                        {review.sentiment}
                     </div>
                  </div>

                  {/* Middle Column: Review Text & Reply Gen */}
                  <div className="w-full md:w-3/4 flex flex-col">
                     <p className="text-sm text-foreground leading-relaxed mb-4">
                        "{review.text}"
                     </p>
                     
                     <div className="mt-auto">
                        {review.reply ? (
                           <div className="bg-[#111113] rounded-lg border border-border-light p-4 mt-2">
                              <div className="flex items-center justify-between mb-3">
                                 <h4 className="text-xs font-bold text-primary uppercase tracking-widest flex items-center gap-1.5 shrink-0">
                                    <Sparkles className="w-3 h-3" /> Configured Reply
                                 </h4>
                              </div>
                              <textarea
                                value={review.reply}
                                onChange={(e) => {
                                   setReviews(prev => prev.map(r => r.id === review.id ? { ...r, reply: e.target.value } : r));
                                }}
                                className="w-full h-20 p-2 rounded-md border border-border-light bg-surface text-sm focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all resize-none text-muted leading-relaxed"
                              />
                              <div className="flex justify-between items-center mt-3">
                                 <button onClick={() => handleGenerateReply(review)} disabled={generatingFor === review.id} className="text-xs text-muted hover:text-white transition-colors flex items-center gap-1">
                                    {generatingFor === review.id ? <Loader2 className="w-3 h-3 animate-spin"/> : <Sparkles className="w-3 h-3" />}
                                    Regenerate
                                 </button>
                                 <Button 
                                    size="sm" 
                                    variant={copiedId === review.id ? "secondary" : "primary"}
                                    onClick={() => handleCopy(review.reply!, review.id)}
                                    className="gap-2 h-8 px-3 text-xs"
                                 >
                                    {copiedId === review.id ? (
                                       <><Check className="w-3 h-3" /> Copied</>
                                    ) : (
                                       <><Copy className="w-3 h-3" /> Copy Text</>
                                    )}
                                 </Button>
                              </div>
                           </div>
                        ) : (
                           <Button 
                              variant="secondary" 
                              onClick={() => handleGenerateReply(review)}
                              disabled={generatingFor === review.id}
                              className="gap-2 text-xs h-9 self-start"
                           >
                              {generatingFor === review.id ? (
                                 <><Loader2 className="w-3.5 h-3.5 animate-spin text-primary" /> Analyzing...</>
                              ) : (
                                 <><Sparkles className="w-3.5 h-3.5 text-primary" /> Generate Ideal Reply</>
                              )}
                           </Button>
                        )}
                     </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
