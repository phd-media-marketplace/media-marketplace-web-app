import { motion } from "framer-motion";
import type { HowItWorksStep } from "../types"; 
import { Cog } from "lucide-react";

export default function HowItWorks({ steps }: { steps: HowItWorksStep[] }) {
  return (
    <section id="howitworks" className="py-24 px-6" style={{ background: "linear-gradient(135deg, #2f0d68 0%, #4a1e9e 100%)" }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-10" 
            initial={{ opacity: 0, y: 24 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.35 }} 
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-4 text-secondary bg-secondary/15 border border-secondary/30"  
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true, amount: 0.35 }} 
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <Cog className="w-3.5 h-3.5" />
              How It Works
            </motion.div>
            <motion.h2 
              className="text-3xl md:text-5xl font-extrabold text-white mb-4" 
              initial={{ opacity: 0, y: 18 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, amount: 0.35 }} 
              transition={{ duration: 0.75, delay: 0.08 }}
            >
              Launch in 4 Simple Steps
            </motion.h2>
            <motion.p 
              className="text-purple-200 max-w-2xl mx-auto" 
              initial={{ opacity: 0, y: 16 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, amount: 0.35 }} 
              transition={{ duration: 0.75, delay: 0.12 }}
            >
              Get your campaigns live in minutes, not days.
            </motion.p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {steps.map((step, i) => (
              <motion.div 
                key={step.num} 
                className="relative px-8 py-6 rounded-2xl border border-white/10" style={{ background: "rgba(255,255,255,0.06)" }} 
                initial={{ opacity: 0, y: 22 }} 
                whileInView={{ opacity: 1, y: 0 }} 
                viewport={{ once: true, amount: 0.25 }} 
                transition={{ duration: 0.55, delay: i * 0.08 }}
              >
                <div className="text-5xl font-extrabold mb-4 text-secondary opacity-30">
                    {step.num}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{step.title}</h3>
                <p className="text-sm text-purple-200 leading-relaxed">{step.desc}</p>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-secondary opacity-50" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
  )
}
