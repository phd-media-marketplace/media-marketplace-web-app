import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X } from "lucide-react";

export default function Navbar() {
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

    const NAV_LINKS = [
        { label: "Features", href: "#features" },
        { label: "How it works", href: "#how-it-works" },
        { label: "Channels", href: "#channels" },
        { label: "Testimonials", href: "#testimonials" },
    ]

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white/95 backdrop-blur-sm border-b border-gray-100 shadow-sm">
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between h-16">
           {/* Logo */}
          <div >
            <Link to={"/"} className="flex items-center gap-3">
              <img src="/favicon.ico" alt="GhanaMedia Pro Logo" className="w-9 h-9 rounded-xl" />
              <span className="font-bold text-lg" style={{ color: "#2f0d68" }}>The Media Marketplace</span>
            </Link>
          </div>
        
          {/* Desktop nav */}
          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map(link => (
              <a key={link.label} href={link.href} className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link to={"/login"} >
              <button className="text-sm font-medium px-4 py-2 rounded-lg border border-primary text-primary transition-colors hover:bg-primary hover:text-white" >
                Sign In
              </button>
            </Link>
            <Link to={"/marketplace"}>
              <button className="text-sm font-semibold px-5 py-2 rounded-lg text-primary border border-secondary bg-secondary transition-all hover:bg-transparent shadow-md">
                Browse Marketplace
              </button>
            </Link>
          </div>

          {/* Mobile menu btn */}
          <button className="md:hidden p-2" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-white border-t border-gray-100 px-6 py-4 space-y-3">
            {NAV_LINKS.map(link => (
              <a key={link.label} href={link.href} className="block text-sm font-medium text-gray-600" onClick={() => setMobileMenuOpen(false)}>
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-accent/30 flex flex-col gap-2">
              <Link to={"/login"}>
                <button className="w-full font-medium px-4 py-3 rounded-lg border text-center">
                  Sign In
                </button>
              </Link>
              <Link to={"/marketplace"}>
                <button className="w-full font-semibold bg-secondary px-4 py-3 rounded-lg text-center text-primary shadow-md hover:opacity-90 transition-all">
                  Browse Marketplace
                </button>
              </Link>
            </div>
          </div>
        )}
      </nav>
  )
}
