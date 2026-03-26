import { Link } from "react-router-dom";
import { motion } from "motion/react";

export function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary uppercase tracking-tight mb-4">About CEZAR</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Redefining modern menswear in the GCC.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center mb-24">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="relative aspect-[4/5] bg-muted"
        >
          <img 
            src="https://images.unsplash.com/photo-1550614000-4b95d415dc15?q=80&w=1000&auto=format&fit=crop" 
            alt="CEZAR Heritage" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-6"
        >
          <h2 className="text-3xl font-heading font-bold uppercase tracking-wider">Our Story</h2>
          <p className="text-muted-foreground leading-relaxed">
            Founded in Riyadh, CEZAR was born from a simple observation: the modern GCC man requires clothing that respects tradition while embracing contemporary design and uncompromising quality.
          </p>
          <p className="text-muted-foreground leading-relaxed">
            We source the finest fabrics globally—from Japanese cotton blends to European linens—and combine them with meticulous tailoring. The result is a collection of premium thobes, casual wear, and formal attire that offers affordable luxury without sacrificing craftsmanship.
          </p>
          <div className="pt-4">
            <Link to="/shop" className="inline-block border border-primary text-primary font-bold px-8 py-4 hover:bg-primary hover:text-secondary transition-colors uppercase tracking-widest text-sm">
              Explore Collection
            </Link>
          </div>
        </motion.div>
      </div>

      <div className="bg-muted py-16 px-8 text-center mb-24">
        <h2 className="text-3xl font-heading font-bold uppercase tracking-wider mb-12">Our Core Values</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          <div>
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider mb-4">Uncompromising Quality</h3>
            <p className="text-muted-foreground text-sm">We believe in garments that last. Every stitch, button, and seam is carefully considered and executed to the highest standards.</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider mb-4">Timeless Design</h3>
            <p className="text-muted-foreground text-sm">Trends fade, but style is eternal. Our designs focus on clean lines, perfect fits, and versatile silhouettes that remain relevant year after year.</p>
          </div>
          <div>
            <h3 className="font-heading font-bold text-lg uppercase tracking-wider mb-4">Customer First</h3>
            <p className="text-muted-foreground text-sm">Your satisfaction is our priority. From our seamless online experience to our fast delivery and hassle-free returns, we put you at the center of everything we do.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
