import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowRight, CheckCircle, PlayCircle, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroSection() {
  return (
    <section className="pt-28 pb-20 px-6 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #2f0d68 0%, #4a1e9e 50%, #2f0d68 100%)" }}>
        {/* Decorative blobs */}
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full opacity-10" style={{ background: "#a6e559", transform: "translate(30%, -30%)" }} />
        <div className="absolute bottom-0 left-0 w-80 h-80 rounded-full opacity-10" style={{ background: "#a6e559", transform: "translate(-30%, 30%)" }} />
        {/* hero content */}
        <div className="max-w-7xl mx-auto relative z-10 lg:grid lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-12">
          <motion.div className="max-w-3xl lg:max-w-none" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.75, ease: "easeOut" }}>
            <motion.div className="inline-flex items-center justify-center w-full md:w-auto gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-6" style={{ background: "rgba(166,229,89,0.2)", color: "#a6e559", border: "1px solid rgba(166,229,89,0.4)" }} initial={{ opacity: 0, scale: 0.95 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.45, delay: 0.05 }}>
              <Zap className="w-3.5 h-3.5" />
              Ghana's #1 Unified Advertising Platform
            </motion.div>
            <motion.h1 className="text-3xl md:text-5xl text-center md:text-left font-extrabold text-white leading-tight mb-6" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.75, delay: 0.08 }}>
              Plan, Buy & Manage<br />
              <span style={{ color: "#a6e559" }}>All Your Media</span><br />
              In One Place
            </motion.h1>
            <motion.p className="text-base md:text-lg text-center md:text-left text-purple-200 mb-10 leading-relaxed max-w-2xl" initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.75, delay: 0.12 }}>
              The media Marketplace is the all-in-one advertising management platform built for Ghanaian businesses and agencies. Run smarter campaigns across TV, Radio, Outdoor, and Digital — with AI-powered insights.
            </motion.p>
            <motion.div className="flex  gap-4" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.6, delay: 0.16 }}>
              <Link to={"/login"}>
                <Button 
                  className="flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg bg-secondary text-primary shadow-2xl hover:opacity-90 transition-all"
                  >
                     Get Started
                  <ArrowRight className="w-5 h-5" />
                </Button>
              </Link>
              <a href="#howitworks">
                <Button 
                  variant="outline" 
                  className="flex items-center gap-2 px-8 py-4 rounded-lg font-semibold text-lg border text-white bg-transparent hover:border-secondary/30 transition-all"
                >
                  <PlayCircle className="w-5 h-5" />
                  See How It Works
                </Button>
              </a>
            </motion.div>
            <motion.div className="flex flex-row justify-between md:justify-start gap-4 mt-10" initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.6, delay: 0.22 }}>
              {["No credit card required", "Pay-as-you-go", "Anywhere, Anytime"].map(t => (
                <div key={t} className="flex flex-col md:flex-row items-center justify-center gap-2 text-sm text-purple-200">
                  <CheckCircle className="w-4 h-4 text-secondary" /> 
                  <p className="text-center">{t}</p>
                </div>
              ))}
            </motion.div>
          </motion.div>

        {/* Hero dashboard mockup */}
        <motion.div className="relative z-10 mt-16 lg:mt-0 lg:self-center" initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.8, delay: 0.12 }}>
          <div className="rounded-2xl overflow-hidden shadow-2xl border border-white/10" style={{ background: "rgba(255,255,255,0.05)", backdropFilter: "blur(10px)" }}>
            <div className="flex items-center gap-2 px-5 py-3 border-b border-white/10">
              <div className="w-3 h-3 rounded-full bg-red-400" />
              <div className="w-3 h-3 rounded-full bg-yellow-400" />
              <div className="w-3 h-3 rounded-full" style={{ background: "#a6e559" }} />
              <span className="ml-4 text-xs text-purple-300">The Media Marketplace — Campaign Dashboard</span>
            </div>
            <div className="p-6 grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Total Budget", value: "₵285,000", sub: "8 campaigns", color: "#3B82F6" },
                { label: "Amount Spent", value: "₵142,500", sub: "50% of budget", color: "#F59E0B" },
                { label: "Total Reach", value: "2.4M", sub: "People reached", color: "#10B981" },
                { label: "Avg. ROI", value: "3.8x", sub: "Return on invest", color: "#a6e559" },
              ].map(card => (
                <div key={card.label} className="rounded-xl p-4" style={{ background: "rgba(255,255,255,0.08)" }}>
                  <p className="text-xs text-purple-300 mb-1">{card.label}</p>
                  <p className="text-xl font-bold text-white">{card.value}</p>
                  <p className="text-xs mt-1" style={{ color: card.color }}>{card.sub}</p>
                </div>
              ))}
            </div>
            <div className="px-6 pb-6">
              <div className="rounded-xl p-4 flex items-center gap-4" style={{ background: "rgba(255,255,255,0.05)" }}>
                <div className="flex-1 h-16 rounded-lg flex items-end gap-1 overflow-hidden">
                  {[40, 60, 45, 80, 65, 90, 75, 95, 70, 85, 100, 88].map((h, i) => (
                    <div key={i} className="flex-1 rounded-t" style={{ height: `${h}%`, background: i % 2 === 0 ? "#a6e559" : "rgba(166,229,89,0.4)" }} />
                  ))}
                </div>
                <div className="text-xs text-purple-300 text-right">
                  <p className="text-white font-bold text-sm">+24%</p>
                  <p>vs last month</p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
        </div>
      </section>
  )
}
