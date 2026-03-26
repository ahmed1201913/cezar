import { Link, Outlet, useLocation } from "react-router-dom";
import { ShoppingBag, Menu, X, MessageCircle, ChevronRight, Instagram, Twitter, Facebook } from "lucide-react";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";

export function Layout() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      {/* Top Announcement Bar */}
      <div className="bg-primary text-secondary text-xs font-medium py-2 text-center px-4">
        Free shipping in KSA on orders over 500 SAR. <span className="underline cursor-pointer">Shop Now</span>
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-50 bg-secondary/90 backdrop-blur-md border-b border-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Mobile menu button */}
            <div className="flex items-center md:hidden">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="text-primary p-2 -ml-2"
              >
                {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>

            {/* Logo */}
            <div className="flex-shrink-0 flex items-center justify-center md:justify-start flex-1 md:flex-none">
              <Link to="/" className="font-heading font-bold text-2xl tracking-widest uppercase">
                Cezar
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex space-x-8 items-center">
              <Link to="/" className="text-sm font-medium text-primary hover:text-accent transition-colors">Home</Link>
              <Link to="/shop" className="text-sm font-medium text-primary hover:text-accent transition-colors">Shop</Link>
              <Link to="/about" className="text-sm font-medium text-primary hover:text-accent transition-colors">About Us</Link>
              <Link to="/contact" className="text-sm font-medium text-primary hover:text-accent transition-colors">Contact</Link>
            </nav>

            {/* Cart Icon */}
            <div className="flex items-center">
              <Link to="/cart" className="text-primary p-2 -mr-2 relative group">
                <ShoppingBag size={24} className="group-hover:text-accent transition-colors" />
                <span className="absolute top-1 right-1 bg-accent text-secondary text-[10px] font-bold h-4 w-4 rounded-full flex items-center justify-center">
                  3
                </span>
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="md:hidden bg-secondary border-b border-muted overflow-hidden"
            >
              <div className="px-4 pt-2 pb-6 space-y-1">
                <Link to="/" className="block px-3 py-4 text-base font-medium text-primary border-b border-muted">Home</Link>
                <Link to="/shop" className="block px-3 py-4 text-base font-medium text-primary border-b border-muted">Shop Collection</Link>
                <Link to="/about" className="block px-3 py-4 text-base font-medium text-primary border-b border-muted">About CEZAR</Link>
                <Link to="/contact" className="block px-3 py-4 text-base font-medium text-primary">Contact Support</Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-secondary pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 md:gap-8 mb-12">
            <div className="col-span-1 md:col-span-1">
              <Link to="/" className="font-heading font-bold text-3xl tracking-widest uppercase mb-6 block">
                Cezar
              </Link>
              <p className="text-muted-foreground text-sm mb-6 max-w-xs">
                Premium fabrics. Timeless design. Elevating men's fashion in the GCC.
              </p>
              <div className="flex space-x-4">
                <a href="#" className="text-secondary hover:text-accent transition-colors"><Instagram size={20} /></a>
                <a href="#" className="text-secondary hover:text-accent transition-colors"><Twitter size={20} /></a>
                <a href="#" className="text-secondary hover:text-accent transition-colors"><Facebook size={20} /></a>
              </div>
            </div>
            
            <div>
              <h4 className="font-heading font-semibold text-lg mb-6 tracking-wide">Shop</h4>
              <ul className="space-y-4">
                <li><Link to="/shop" className="text-muted-foreground hover:text-secondary text-sm transition-colors">New Arrivals</Link></li>
                <li><Link to="/shop" className="text-muted-foreground hover:text-secondary text-sm transition-colors">Best Sellers</Link></li>
                <li><Link to="/shop" className="text-muted-foreground hover:text-secondary text-sm transition-colors">Thobes</Link></li>
                <li><Link to="/shop" className="text-muted-foreground hover:text-secondary text-sm transition-colors">Casual Wear</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-lg mb-6 tracking-wide">Support</h4>
              <ul className="space-y-4">
                <li><Link to="/faq" className="text-muted-foreground hover:text-secondary text-sm transition-colors">FAQ</Link></li>
                <li><Link to="/policies" className="text-muted-foreground hover:text-secondary text-sm transition-colors">Shipping & Returns</Link></li>
                <li><Link to="/contact" className="text-muted-foreground hover:text-secondary text-sm transition-colors">Contact Us</Link></li>
                <li><Link to="/about" className="text-muted-foreground hover:text-secondary text-sm transition-colors">Size Guide</Link></li>
              </ul>
            </div>

            <div>
              <h4 className="font-heading font-semibold text-lg mb-6 tracking-wide">Newsletter</h4>
              <p className="text-muted-foreground text-sm mb-4">Subscribe to receive updates, access to exclusive deals, and more.</p>
              <form className="flex flex-col space-y-2" onSubmit={(e) => e.preventDefault()}>
                <input 
                  type="email" 
                  placeholder="Enter your email address" 
                  className="bg-transparent border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-accent transition-colors text-secondary"
                  required
                />
                <button 
                  type="submit" 
                  className="bg-secondary text-primary font-medium px-4 py-3 text-sm hover:bg-accent hover:text-secondary transition-colors uppercase tracking-wider"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>
          
          <div className="border-t border-muted-foreground/20 pt-8 flex flex-col md:flex-row justify-between items-center">
            <p className="text-muted-foreground text-xs mb-4 md:mb-0">
              &copy; {new Date().getFullYear()} CEZAR. All rights reserved.
            </p>
            <div className="flex space-x-4 text-xs text-muted-foreground">
              <Link to="/policies" className="hover:text-secondary transition-colors">Privacy Policy</Link>
              <Link to="/policies" className="hover:text-secondary transition-colors">Terms of Service</Link>
            </div>
          </div>
        </div>
      </footer>

      {/* Floating WhatsApp Button */}
      <a 
        href="https://wa.me/1234567890" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 bg-[#25D366] text-white p-4 rounded-full shadow-lg hover:scale-110 transition-transform z-50 flex items-center justify-center"
        aria-label="Chat with us on WhatsApp"
      >
        <MessageCircle size={28} />
      </a>
    </div>
  );
}
