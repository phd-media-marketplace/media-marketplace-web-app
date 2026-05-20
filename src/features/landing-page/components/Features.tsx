import { motion } from "framer-motion";
import { Award } from "lucide-react";
import type { Features } from "../types";

export default function Features({ featureContent }: { featureContent: Features[] }) {
  return (
    <section id="features" className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.35 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold mb-4"
              style={{ background: "rgba(47,13,104,0.08)", color: "#2f0d68" }}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.5, delay: 0.05 }}
            >
              <Award className="w-3.5 h-3.5" />
              Platform Features
            </motion.div>
            <motion.h2
              className="text-3xl md:text-5xl font-extrabold mb-4"
              style={{ color: "#2f0d68" }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.08 }}
            >
              Everything You Need to<br />Run <span className="text-secondary text-shadow-primary/10 text-shadow-xs">Winning Campaigns</span>
            </motion.h2>
            <motion.p
              className=" text-accent/70 max-w-2xl mx-auto"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.35 }}
              transition={{ duration: 0.7, delay: 0.14 }}
            >
              From planning to proof-of-performance, The Media Marketplace covers every stage of your advertising lifecycle.
            </motion.p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {featureContent.map((f) => {
              const Icon = f.icon;
              return (
                <motion.div
                  key={f.title}
                  className="px-8 py-6 rounded-2xl border border-accent/5 shadow bg-linear-to-br from-white via-slate-50 to-primary/5 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 group"
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, ease: "easeOut" }}
                >
                  <div className="w-12 h-12 rounded-xl flex items-center justify-center mb-5 text-white shadow-lg shadow-primary/20 bg-linear-to-br from-primary via-[#4a1e9e] to-secondary">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-bold mb-2" style={{ color: "#2f0d68" }}>{f.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{f.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
    </section>
  )
}
