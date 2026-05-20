import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="py-12 px-6 bg-gray-900 text-gray-400">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <Link to="/" className="flex items-center gap-3">
                <img src="/favicon.ico" alt="GhanaMedia Pro Logo" className="w-9 h-9 rounded-xl" />
                <span className="font-bold text-lg">The Media Marketplace</span>
            </Link>
            <div className="flex flex-wrap gap-6 text-sm">
                {["Privacy Policy", "Terms of Service", "Contact Us",].map(l => (
                    <Link key={l} to={`/${l.toLowerCase().replace(/\s+/g, '-')}`} className="hover:text-white transition-colors">
                        {l}
                    </Link>
                ))}
            </div>
            <p className="text-xs">© 2026 The Media Marketplace. All rights reserved.</p>
          </div>
        </div>
    </footer>
  )
}
