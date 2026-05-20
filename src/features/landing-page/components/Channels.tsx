import { motion } from "framer-motion";
import type { ChannelProps } from "../types";
import { Radio } from "lucide-react";

export default function Channels({ channels }: { channels: ChannelProps[] }) {
    
  return (
    <section id="channels" className="py-24 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-10" 
            initial={{ opacity: 0, y: 24 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.35 }} 
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div 
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary/10 text-primary rounded-full text-xs font-semibold mb-4" 
              
              initial={{ opacity: 0, scale: 0.95 }} 
              whileInView={{ opacity: 1, scale: 1 }} 
              viewport={{ once: true, amount: 0.35 }} 
              transition={{ duration: 0.45, delay: 0.05 }}
            >
              <Radio className="w-3.5 h-3.5" />
              Media Channels
            </motion.div>
            <motion.h2 className="text-3xl md:text-5xl font-extrabold mb-4" style={{ color: "#2f0d68" }} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.75, delay: 0.08 }}>
              One Platform. Every Channel.
            </motion.h2>
            <motion.p className="text-accent/70 max-w-2xl mx-auto" initial={{ opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.35 }} transition={{ duration: 0.75, delay: 0.12 }}>
              Access Ghana's largest marketplace of verified media vendors across all channels.
            </motion.p>
          </motion.div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {channels.map((ch) => {
                const Icon = ch.icon;
                return (
              <motion.div key={ch.label} className="relative p-8 rounded-2xl text-white overflow-hidden group hover:scale-105 transition-transform duration-300" style={{ background: `linear-gradient(135deg, #2f0d68, #4a1e9e)` }} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.25 }} transition={{ duration: 0.55, ease: "easeOut" }}>
                <div className="absolute top-0 right-0 w-24 h-24 rounded-full opacity-10" style={{ background: "#a6e559", transform: "translate(30%, -30%)" }} />
                <div className="w-14 h-14 rounded-xl flex items-center justify-center mb-4" style={{ background: "rgba(166,229,89,0.2)" }}>
                  <div style={{ color: "#a6e559" }}>
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <h3 className="text-lg font-bold mb-1">{ch.label}</h3>
                <p className="text-sm text-purple-200">{ch.count}</p>
              </motion.div>
            )})}
          </div>

          {/* Digital metrics highlight */}
          <motion.div 
            className="mt-12 p-8 rounded-2xl border bg-primary/4 border-primary/5"
            initial={{ opacity: 0, y: 24 }} 
            whileInView={{ opacity: 1, y: 0 }} 
            viewport={{ once: true, amount: 0.25 }} 
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.h3 
              className="text-xl text-primary font-bold mb-6" 
              initial={{ opacity: 0, y: 14 }} 
              whileInView={{ opacity: 1, y: 0 }} 
              viewport={{ once: true, amount: 0.25 }} 
              transition={{ duration: 0.55, delay: 0.05 }}
            >
              Audience & Reach Metrics We Track
            </motion.h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              {[
                { metric: "GRP", desc: "Gross Rating Points", example: "100 GRPs" },
                { metric: "CPM", desc: "Cost Per Thousand Impressions", example: "From ₵5/CPM" },
                { metric: "Reach", desc: "Weekly / Monthly Reach", example: "2.4M weekly" },
                { metric: "Avg. Frequency", desc: "Average exposures per person", example: "3.2x" },
              ].map(m => (
                <motion.div 
                  key={m.metric} 
                  className="text-center p-4 bg-primary/6 rounded-xl space-y-3" 
                  initial={{ opacity: 0, y: 14 }} 
                  whileInView={{ opacity: 1, y: 0 }} 
                  viewport={{ once: true, amount: 0.25 }} 
                  transition={{ duration: 0.5 }}
                >
                  <h4 className="text-2xl font-extrabold text-primary">
                    {m.metric}
                  </h4>
                  <p className="text-xs font-semibold text-gray-500">
                    {m.desc}
                  </p>
                  <div className="text-xs font-medium text-primary bg-secondary/80 rounded-2xl p-1" >
                    {m.example}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
    </section>
  )
}
