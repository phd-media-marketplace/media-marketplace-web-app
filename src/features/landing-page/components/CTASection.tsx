import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function CTASection() {
	return (
		<section
			className="py-24 px-6"
			style={{
				background: "linear-gradient(135deg, #2f0d68 0%, #4a1e9e 100%)",
			}}
		>
			<div className="max-w-3xl mx-auto text-center">
				<h2 className="text-3xl md:text-5xl font-extrabold text-white mb-6">
					Ready to Transform Your
					<br />
					<span style={{ color: "#a6e559" }}>Advertising Strategy?</span>
				</h2>
				<p className="text-purple-200 mb-10">
					Join 500+ Ghanaian businesses running smarter, more effective
					campaigns with The Media Marketplace.
				</p>
				<div className="flex flex-col sm:flex-row gap-4 justify-center">
					<Link to={"/login"}>
						<Button
              className="flex items-center gap-2 px-15 py-6 rounded-md font-semibold text-lg bg-secondary text-primary shadow-2xl hover:opacity-90 transition-all"
            >
							Get Started
							<ArrowRight className="w-5 h-5" />
						</Button>
					</Link>
				</div>
				<p className="mt-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-sm text-purple-300 text-center">
					<span>No credit card required</span>
					<span className="text-secondary text-base leading-none">·</span>
					<span>Pay as you go</span>
					<span className="text-secondary text-base leading-none">·</span>
					<span>Advertise Anywhere, Anytime</span>
				</p>
			</div>
		</section>
	);
}
