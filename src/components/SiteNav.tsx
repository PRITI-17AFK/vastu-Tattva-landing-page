import { Link, useLocation } from "react-router-dom";
import { useState } from "react";
import { Menu, X } from "lucide-react";

const SiteNav = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);
  const isAstrology = location.pathname === "/" || location.pathname === "/astrology";

  return (
    <nav className="sticky top-0 z-50 bg-background/90 backdrop-blur-md border-b border-border">
      <div className="container flex items-center justify-between h-16">
        <Link to="/" className="font-display text-xl font-bold text-primary">
          Avinash Guruji
        </Link>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-1">
          <Link
            to="/"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              isAstrology
                ? "bg-secondary text-secondary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Astrology Consultation
          </Link>
          <Link
            to="/vastu"
            className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors ${
              !isAstrology
                ? "bg-secondary text-secondary-foreground"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            Vastu Tattva
          </Link>
        </div>

        {/* Mobile toggle */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden border-t border-border bg-background px-4 pb-4 space-y-2">
          <Link
            to="/"
            onClick={() => setMobileOpen(false)}
            className={`block px-4 py-3 rounded-lg text-sm font-medium ${
              isAstrology ? "bg-secondary text-secondary-foreground" : "text-muted-foreground"
            }`}
          >
            Astrology Consultation
          </Link>
          <Link
            to="/vastu"
            onClick={() => setMobileOpen(false)}
            className={`block px-4 py-3 rounded-lg text-sm font-medium ${
              !isAstrology ? "bg-secondary text-secondary-foreground" : "text-muted-foreground"
            }`}
          >
            Vastu Tattva
          </Link>
        </div>
      )}
    </nav>
  );
};

export default SiteNav;
