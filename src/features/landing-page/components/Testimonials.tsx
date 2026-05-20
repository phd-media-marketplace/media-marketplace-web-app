import { motion } from "framer-motion";
import { Megaphone, Star } from "lucide-react";
import type { TestimonialProps } from "../types";

export default function Testimonials({
	testimonials,
}: {
	testimonials: TestimonialProps[];
}) {
	return (
		<section id="testimonials" className="py-24 px-6 bg-gray-50">
			<div className="max-w-7xl mx-auto">
				<motion.div
					className="text-center mb-16"
					initial={{ opacity: 0, y: 24 }}
					whileInView={{ opacity: 1, y: 0 }}
					viewport={{ once: true, amount: 0.35 }}
					transition={{ duration: 0.7, ease: "easeOut" }}
				>
					<motion.div
						className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs text-primary bg-primary/10 font-semibold mb-4"
						initial={{ opacity: 0, scale: 0.95 }}
						whileInView={{ opacity: 1, scale: 1 }}
						viewport={{ once: true, amount: 0.35 }}
						transition={{ duration: 0.45, delay: 0.05 }}
					>
            <Megaphone className="w-3.5 h-3.5" />
						Testimonials
					</motion.div>
					<motion.h2
						className="text-3xl md:text-5xl font-extrabold mb-4"
						style={{ color: "#2f0d68" }}
						initial={{ opacity: 0, y: 18 }}
						whileInView={{ opacity: 1, y: 0 }}
						viewport={{ once: true, amount: 0.35 }}
						transition={{ duration: 0.75, delay: 0.08 }}
					>
						What Our Customers Say
					</motion.h2>
				</motion.div>
				<div className="grid md:grid-cols-3 gap-8">
					{testimonials.map((t) => (
						<motion.div
							key={t.name}
							className="bg-white rounded-2xl p-8 shadow-lg border border-gray-100"
							initial={{ opacity: 0, y: 22 }}
							whileInView={{ opacity: 1, y: 0 }}
							viewport={{ once: true, amount: 0.25 }}
							transition={{ duration: 0.55 }}
						>
							<div className="flex gap-1 mb-4">
								{Array.from({ length: t.stars }).map((_, i) => (
									<Star
										key={i}
										className="w-4 h-4 fill-current"
										style={{ color: "#a6e559" }}
									/>
								))}
							</div>
							<p className="text-gray-600 leading-relaxed mb-6 text-sm">
								"{t.quote}"
							</p>
							<div>
								<p className="font-bold text-sm" style={{ color: "#2f0d68" }}>
									{t.name}
								</p>
								<p className="text-xs text-gray-400">{t.role}</p>
							</div>
						</motion.div>
					))}
				</div>
			</div>
		</section>
	);
}
