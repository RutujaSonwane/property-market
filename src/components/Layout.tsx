import { Link, Outlet, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { Building2, Menu, X, MapPin, Phone, Mail } from "lucide-react";
import { WhatsAppButton } from "./WhatsAppButton";
import { cn } from "../lib/utils";

export function Layout() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location.pathname]);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];

  return (
    <div className="min-h-screen flex flex-col font-sans text-slate-800 selection:bg-amber-500 selection:text-white">
      {/* Top Bar */}
      <div className="bg-slate-900 text-slate-300 py-2 px-4 md:px-8 text-xs sm:text-sm flex flex-col sm:flex-row justify-between items-center z-50">
        <div className="flex items-center gap-4 mb-2 sm:mb-0">
          <span className="flex items-center gap-1">
            <Phone size={14} className="text-amber-500" /> +91 77678 88881
          </span>
          <span className="flex items-center gap-1">
            <MapPin size={14} className="text-amber-500" /> NIBM Post Office Rd, Pune
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-amber-500 font-semibold bg-amber-500/10 px-2 py-0.5 rounded">Google Rating 5.0 ⭐ (135 Reviews)</span>
          <span className="hidden md:inline">Open until 10 PM</span>
        </div>
      </div>

      {/* Main Navigation */}
      <header
        className={cn(
          "sticky top-0 z-40 transition-all duration-300 border-b",
          isScrolled
            ? "bg-white/95 backdrop-blur-md shadow-sm border-slate-200 py-3"
            : "bg-white border-transparent py-5"
        )}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="bg-slate-900 text-amber-500 p-2 rounded-lg group-hover:bg-amber-500 group-hover:text-slate-900 transition-colors">
              <Building2 size={28} />
            </div>
            <div className="flex flex-col leading-none">
              <span className="font-bold text-xl sm:text-2xl text-slate-900 tracking-tight">Property Market</span>
              <span className="text-[10px] sm:text-xs font-semibold text-amber-600 uppercase tracking-widest mt-1">India</span>
            </div>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-sm font-semibold transition-colors hover:text-amber-600",
                  location.pathname === link.path
                    ? "text-amber-600"
                    : "text-slate-600"
                )}
              >
                {link.name}
              </Link>
            ))}
            <Link
              to="/contact"
              className="bg-slate-900 text-white px-5 py-2.5 rounded-md text-sm font-semibold hover:bg-amber-600 transition-colors"
            >
              Consult Now
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-md"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        {mobileMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-b border-slate-200 shadow-lg py-4 px-4 flex flex-col gap-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={cn(
                  "text-lg font-medium py-2 border-b border-slate-100",
                  location.pathname === link.path
                    ? "text-amber-600"
                    : "text-slate-700"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>
        )}
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 text-slate-300 pt-16 pb-8 border-t-4 border-amber-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="flex items-center gap-2 mb-6">
              <Building2 size={32} className="text-amber-500" />
              <div className="flex flex-col leading-none">
                <span className="font-bold text-2xl text-white tracking-tight">Property Market</span>
                <span className="text-xs font-semibold text-amber-500 uppercase tracking-widest mt-1">India</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed max-w-sm mb-6">
              Pune's premier real estate consultancy. We provide comprehensive services ranging from luxury and commercial sales to property management and investing advice.
            </p>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-amber-500" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <span className="text-white font-medium">5.0 / 5</span>
              <span className="text-xs text-slate-400">(135 Google Reviews)</span>
            </div>
          </div>
          
          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Quick Links</h3>
            <ul className="space-y-3 flex flex-col">
              {navLinks.map((link) => (
                <Link key={link.name} to={link.path} className="text-sm hover:text-amber-500 transition-colors w-fit">
                  {link.name}
                </Link>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-white font-semibold mb-6 uppercase text-sm tracking-wider">Contact Details</h3>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm">
                <MapPin size={18} className="text-amber-500 shrink-0 mt-0.5" />
                <span>Shop # 3, D -1, Sunshree - E Society, NIBM Post Office Rd, Salunkhe Vihar Society, Mohammed Wadi, Pune, Maharashtra 411048</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <Phone size={18} className="text-amber-500 shrink-0" />
                <span>077678 88881</span>
              </li>
              <li className="flex items-center gap-3 text-sm">
                <div className="w-[18px] shrink-0 flex justify-center">
                  <div className="w-2 h-2 rounded-full bg-amber-500"></div>
                </div>
                <span>Open until 10:00 PM</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12 pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p>&copy; {new Date().getFullYear()} Property Market India. All rights reserved.</p>
          <p>Designed for excellence by Kabir & Team.</p>
        </div>
      </footer>

      {/* Floating Action Button */}
      <WhatsAppButton />
    </div>
  );
}
