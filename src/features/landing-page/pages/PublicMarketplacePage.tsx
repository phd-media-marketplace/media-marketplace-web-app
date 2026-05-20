import { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Sparkles, ShieldCheck, ShoppingBag, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import PackageCard from "@/features/agency-client-features/marketplace/components/PackageCard";
import FiltersPanel from "@/features/agency-client-features/marketplace/components/FiltersPanel";
import { dummyMediaPackages } from "@/features/agency-client-features/marketplace/dummy-data";
import type { MarketplaceFilters } from "@/features/agency-client-features/marketplace/types";

export default function PublicMarketplacePage() {
	const navigate = useNavigate();
	const [filters, setFilters] = useState<MarketplaceFilters>({
		page: 1,
		limit: 6,
	});

	const filteredPackages = useMemo(() => {
		return dummyMediaPackages.filter((pkg) => {
			if (filters.mediaType && pkg.mediaType !== filters.mediaType) {
				return false;
			}

			if (filters.location && pkg.location !== filters.location) {
				return false;
			}

			if (filters.minCost && pkg.finalPrice < filters.minCost) {
				return false;
			}

			if (filters.maxCost && pkg.finalPrice > filters.maxCost) {
				return false;
			}

			return true;
		});
	}, [filters]);

	const visiblePackages = filteredPackages.slice(0, 6);

	const handleFilterChange = (newFilters: MarketplaceFilters) => {
		setFilters(newFilters);
	};

	const handleResetFilters = () => {
		setFilters({
			page: 1,
			limit: 6,
		});
	};

	return (
		<div className=" pt-20 min-h-screen bg-linear-to-br from-slate-50 via-white to-primary/5">
			<div className="mx-auto flex w-full max-w-7xl flex-col gap-8 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
				<div className="space-y-4">
					<h1 className="text-3xl font-black tracking-tight text-primary sm:text-4xl">Marketplace Packages</h1>
					<p className="text-accent/70">Filter what you need first, then explore curated package previews.</p>
				</div>

				<div className="sticky top-24 z-30 rounded-xl backdrop-blur-sm">
					<FiltersPanel filters={filters} onFilterChange={handleFilterChange} onReset={handleResetFilters} />
				</div>

				<p className="text-sm text-slate-600">
					Showing <span className="font-semibold text-slate-900">{visiblePackages.length}</span> of <span className="font-semibold text-slate-900">{filteredPackages.length}</span> matching packages
				</p>

				<div className="space-y-6">
					{visiblePackages.length > 0 ? (
						<div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
							{visiblePackages.map((pkg, index) => (
								<motion.div
									key={pkg.id}
									initial={{ opacity: 0, y: 12 }}
									animate={{ opacity: 1, y: 0 }}
									transition={{ duration: 0.32, delay: index * 0.04 }}
								>
									<PackageCard mediaPackage={pkg} />
								</motion.div>
							))}
						</div>
					) : (
						<div className="rounded-2xl border border-slate-200 bg-white/90 p-8 text-center text-slate-600 shadow-sm">
							No packages match these filters right now. Try clearing one or two filters.
						</div>
					)}

					{/* <div className="mt-6 flex items-center justify-center">
						<Button
							onClick={() => navigate("/login")}
							className="rounded-full bg-secondary px-12 py-2 text-base font-semibold text-primary hover:bg-secondary/90"
						>
							Sign in to view all packages
							<ArrowRight className="ml-2 h-4 w-4" />
						</Button>
					</div> */}
				</div>

				<motion.section
					initial={{ opacity: 0, y: 20 }}
					animate={{ opacity: 1, y: 0 }}
					className="overflow-hidden rounded-4xl border border-white/70 bg-linear-to-r from-slate-950 via-primary to-secondary p-8 text-white shadow-[0_25px_80px_rgba(94,73,227,0.18)]"
				>
					<div className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-center">
						<div className="space-y-4">
							<div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-4 py-2 text-sm font-medium text-white/85 backdrop-blur-sm">
								<Sparkles className="h-4 w-4 text-secondary" />
								Marketplace Preview
							</div>
							<h2 className="max-w-3xl text-3xl font-black tracking-tight sm:text-4xl">
								Browse media packages, then sign in when you are ready to plan.
							</h2>
						</div>

						<div className="flex flex-col justify-self-start gap-3 lg:justify-self-end">
							<Button
								onClick={() => navigate("/login")}
								className="rounded-full bg-white px-6 text-base font-semibold text-slate-950 hover:bg-white/90"
							>
								Sign in to plan
								<ArrowRight className="ml-2 h-4 w-4" />
							</Button>
							<Button
								onClick={() => navigate("/")}
								variant="outline"
								className="rounded-full border-white/30 bg-transparent px-6 text-base font-semibold text-white hover:bg-white/10"
							>
                <ArrowLeft className="mr-2 h-4 w-4" />
								Back to landing page
							</Button>
						</div>
					</div>

					<div className="mt-6 grid gap-4 md:grid-cols-3">
						{[
							{
								icon: ShoppingBag,
								title: "Curated packages",
								copy: "Browse premium bundles with clear pricing and reach.",
							},
							{
								icon: ShieldCheck,
								title: "Protected actions",
								copy: "Sign-in required only when you add a package to a plan.",
							},
							{
								icon: Sparkles,
								title: "Premium experience",
								copy: "Modern cards, sharp visuals, and fast discovery.",
							},
						].map((item) => {
							const Icon = item.icon;
							return (
								<div
									key={item.title}
									className="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-sm"
								>
									<Icon className="h-5 w-5 text-secondary" />
									<p className="mt-3 text-sm font-semibold">{item.title}</p>
									<p className="mt-1 text-sm text-white/70">{item.copy}</p>
								</div>
							);
						})}
					</div>

					<div className="mt-8 flex flex-col items-center gap-4 text-center">
						<p className="max-w-6xl text-center text-base leading-7 text-white/80">
							The marketplace is open to everyone. Adding a package to a media plan requires a sign-in so we can save your workflow and keep the planning experience secure.
						</p>
					</div>
				</motion.section>
			</div>
		</div>
	);
}
