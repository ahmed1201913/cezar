import { Link } from "react-router-dom";
import { ArrowRight, ShieldCheck, Truck, RotateCcw, CreditCard, Star } from "lucide-react";
import { products } from "../data";
import { ProductCard } from "../components/ProductCard";
import { motion } from "motion/react";

export function Home() {
  const featuredProducts = products.slice(0, 4);
  const trendingProducts = products.filter(p => p.isBestSeller).slice(0, 4);

  return (
    <div className="flex flex-col w-full overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-[85vh] w-full bg-primary flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1550614000-4b95d415dc15?q=80&w=2000&auto=format&fit=crop" 
            alt="CEZAR Model" 
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent" />
        </div>
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.h1 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-4xl md:text-6xl lg:text-7xl font-heading font-bold text-secondary uppercase tracking-tight mb-6 leading-tight"
          >
            Elevate Your Style <br className="hidden md:block" /> with CEZAR
          </motion.h1>
          
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-secondary/90 mb-10 max-w-2xl font-light"
          >
            Premium fabrics. Timeless design. Affordable luxury for the modern GCC man.
          </motion.p>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Link 
              to="/shop" 
              className="inline-flex items-center justify-center bg-secondary text-primary font-bold px-8 py-4 text-sm md:text-base hover:bg-accent hover:text-secondary transition-all duration-300 uppercase tracking-widest group"
            >
              Shop Collection
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Value Proposition */}
      <section className="bg-muted py-12 border-y border-muted-foreground/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="flex flex-col items-center text-center">
              <ShieldCheck size={32} className="text-accent mb-4" />
              <h3 className="font-heading font-semibold text-primary mb-2 uppercase tracking-wider text-sm">Premium Quality</h3>
              <p className="text-muted-foreground text-xs max-w-[200px]">Finest fabrics sourced globally for lasting durability.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <Truck size={32} className="text-accent mb-4" />
              <h3 className="font-heading font-semibold text-primary mb-2 uppercase tracking-wider text-sm">Fast Delivery</h3>
              <p className="text-muted-foreground text-xs max-w-[200px]">2-4 days delivery across Saudi Arabia & GCC.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <RotateCcw size={32} className="text-accent mb-4" />
              <h3 className="font-heading font-semibold text-primary mb-2 uppercase tracking-wider text-sm">Easy Returns</h3>
              <p className="text-muted-foreground text-xs max-w-[200px]">Hassle-free 14-day return policy on all items.</p>
            </div>
            <div className="flex flex-col items-center text-center">
              <CreditCard size={32} className="text-accent mb-4" />
              <h3 className="font-heading font-semibold text-primary mb-2 uppercase tracking-wider text-sm">Secure Payments</h3>
              <p className="text-muted-foreground text-xs max-w-[200px]">Apple Pay, Mada, Credit Card, and COD available.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Collection */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary uppercase tracking-tight mb-2">New Arrivals</h2>
              <p className="text-muted-foreground">Discover our latest premium additions.</p>
            </div>
            <Link to="/shop" className="hidden md:flex items-center text-sm font-medium text-primary hover:text-accent transition-colors uppercase tracking-wider group">
              View All <ArrowRight className="ml-1 group-hover:translate-x-1 transition-transform" size={16} />
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-8">
            {featuredProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="mt-10 text-center md:hidden">
            <Link to="/shop" className="inline-flex items-center justify-center border border-primary text-primary font-medium px-8 py-3 text-sm hover:bg-primary hover:text-secondary transition-colors uppercase tracking-wider w-full">
              View All Collection
            </Link>
          </div>
        </div>
      </section>

      {/* Split Banner */}
      <section className="py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 h-[600px]">
            <div className="relative h-full group overflow-hidden bg-muted">
              <img 
                src="https://images.unsplash.com/photo-1593032465175-481ac7f401a0?q=80&w=1000&auto=format&fit=crop" 
                alt="Formal Wear" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-3xl font-heading font-bold text-secondary uppercase tracking-widest mb-4">The Formal Edit</h3>
                <Link to="/shop?category=formal" className="bg-transparent border border-secondary text-secondary font-medium px-8 py-3 text-sm hover:bg-secondary hover:text-primary transition-colors uppercase tracking-wider">
                  Shop Formal
                </Link>
              </div>
            </div>
            <div className="relative h-full group overflow-hidden bg-muted">
              <img 
                src="https://images.unsplash.com/photo-1516257984-b1b4d707412e?q=80&w=1000&auto=format&fit=crop" 
                alt="Casual Wear" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500" />
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-6">
                <h3 className="text-3xl font-heading font-bold text-secondary uppercase tracking-widest mb-4">Everyday Essentials</h3>
                <Link to="/shop?category=casual" className="bg-transparent border border-secondary text-secondary font-medium px-8 py-3 text-sm hover:bg-secondary hover:text-primary transition-colors uppercase tracking-wider">
                  Shop Casual
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trending / Best Sellers */}
      <section className="py-20 bg-muted/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-heading font-bold text-primary uppercase tracking-tight mb-4">Trending Now</h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">Our most loved pieces, chosen by you. Limited stock available.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-8">
            {trendingProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof / Reviews */}
      <section className="py-24 bg-primary text-secondary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-heading font-bold uppercase tracking-tight mb-4">The CEZAR Experience</h2>
            <div className="flex justify-center items-center gap-2 text-accent mb-2">
              {[...Array(5)].map((_, i) => <Star key={i} size={20} fill="currentColor" />)}
            </div>
            <p className="text-secondary/70">Trusted by over 10,000+ men across the GCC</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { name: "Ahmed A.", location: "Riyadh, KSA", text: "The quality of the thobes is unmatched. Perfect fit right out of the box and the fabric feels incredibly premium. Will definitely order again." },
              { name: "Khalid M.", location: "Jeddah, KSA", text: "Fast delivery and excellent customer service. The casual shirts are my new go-to for weekend outings. Highly recommended." },
              { name: "Omar S.", location: "Dubai, UAE", text: "I was skeptical about buying suits online, but CEZAR exceeded my expectations. The tailoring is precise and the materials are top-notch." }
            ].map((review, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="bg-secondary/5 p-8 border border-secondary/10 flex flex-col"
              >
                <div className="flex text-accent mb-4">
                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
                </div>
                <p className="text-secondary/90 italic mb-6 flex-grow">"{review.text}"</p>
                <div>
                  <p className="font-heading font-bold uppercase tracking-wider text-sm">{review.name}</p>
                  <p className="text-secondary/50 text-xs">{review.location}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Email Capture */}
      <section className="py-24 bg-accent text-secondary relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-10">
          <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] mix-blend-overlay"></div>
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-heading font-bold uppercase tracking-tight mb-4">Join The Club</h2>
          <p className="text-lg mb-8 text-secondary/90">Sign up for exclusive offers, early access to new collections, and receive <span className="font-bold underline">10% off your first order</span>.</p>
          
          <form className="flex flex-col sm:flex-row gap-2 max-w-xl mx-auto" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-grow bg-secondary text-primary px-6 py-4 focus:outline-none focus:ring-2 focus:ring-primary/50"
              required
            />
            <button 
              type="submit" 
              className="bg-primary text-secondary font-bold px-8 py-4 hover:bg-primary/90 transition-colors uppercase tracking-widest whitespace-nowrap"
            >
              Get 10% Off
            </button>
          </form>
          <p className="text-xs mt-4 text-secondary/70">By subscribing, you agree to our Terms of Service and Privacy Policy.</p>
        </div>
      </section>
    </div>
  );
}
