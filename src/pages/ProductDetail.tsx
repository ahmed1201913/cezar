import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { products } from "../data";
import { Star, Truck, RotateCcw, ShieldCheck, ChevronRight, Minus, Plus, ShoppingBag, Heart } from "lucide-react";
import { motion } from "motion/react";

export function ProductDetail() {
  const { id } = useParams();
  const product = products.find(p => p.id === id) || products[0];
  const [selectedImage, setSelectedImage] = useState(product.images[0]);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);

  const sizes = ["S", "M", "L", "XL", "XXL"];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Breadcrumbs */}
      <nav className="flex text-xs text-muted-foreground mb-8 uppercase tracking-wider">
        <Link to="/" className="hover:text-primary transition-colors">Home</Link>
        <ChevronRight size={14} className="mx-2" />
        <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
        <ChevronRight size={14} className="mx-2" />
        <span className="text-primary font-medium">{product.name}</span>
      </nav>

      <div className="flex flex-col md:flex-row gap-12 lg:gap-20">
        {/* Image Gallery */}
        <div className="w-full md:w-1/2 flex flex-col-reverse md:flex-row gap-4">
          <div className="flex md:flex-col gap-4 overflow-x-auto md:overflow-visible">
            {product.images.map((img, idx) => (
              <button 
                key={idx} 
                onClick={() => setSelectedImage(img)}
                className={`w-20 h-24 flex-shrink-0 border-2 transition-all ${selectedImage === img ? 'border-primary' : 'border-transparent opacity-60 hover:opacity-100'}`}
              >
                <img src={img} alt={`${product.name} ${idx + 1}`} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </button>
            ))}
          </div>
          <div className="flex-grow relative bg-muted aspect-[3/4] md:aspect-[3/4]">
            <img 
              src={selectedImage} 
              alt={product.name} 
              className="w-full h-full object-cover absolute inset-0"
              referrerPolicy="no-referrer"
            />
            {product.isBestSeller && (
              <span className="absolute top-4 left-4 bg-primary text-secondary text-xs font-bold uppercase tracking-wider px-3 py-1.5 z-10">
                Best Seller
              </span>
            )}
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2 flex flex-col">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary uppercase tracking-tight mb-2">{product.name}</h1>
          
          <div className="flex items-center gap-4 mb-6">
            <div className="flex items-center gap-1">
              <div className="flex text-accent">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={16} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground ml-2">({product.reviews} reviews)</span>
            </div>
          </div>

          <div className="flex items-center gap-4 mb-8">
            <span className="text-2xl font-bold text-primary">{product.price} SAR</span>
            {product.originalPrice && (
              <span className="text-lg text-muted-foreground line-through">{product.originalPrice} SAR</span>
            )}
            {product.originalPrice && (
              <span className="bg-red-100 text-red-800 text-xs font-bold px-2 py-1 rounded">
                Save {product.originalPrice - product.price} SAR
              </span>
            )}
          </div>

          <p className="text-muted-foreground mb-8 leading-relaxed">
            {product.description}
          </p>

          {/* Scarcity / Urgency */}
          {product.stock <= 10 && (
            <div className="bg-accent/10 border border-accent/20 text-accent-hover px-4 py-3 rounded-sm flex items-center gap-3 mb-8">
              <div className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              <p className="text-sm font-medium">Hurry! Only {product.stock} left in stock.</p>
            </div>
          )}

          {/* Size Selector */}
          <div className="mb-8">
            <div className="flex justify-between items-center mb-4">
              <span className="font-heading font-bold uppercase tracking-wider text-sm">Select Size</span>
              <button className="text-xs text-muted-foreground underline hover:text-primary transition-colors">Size Guide</button>
            </div>
            <div className="grid grid-cols-5 gap-2">
              {sizes.map(size => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`py-3 border text-sm font-medium transition-colors ${
                    selectedSize === size 
                      ? 'border-primary bg-primary text-secondary' 
                      : 'border-muted-foreground/30 text-primary hover:border-primary'
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
            {!selectedSize && <p className="text-red-500 text-xs mt-2 hidden" id="size-error">Please select a size</p>}
          </div>

          {/* Quantity & Add to Cart */}
          <div className="flex gap-4 mb-10">
            <div className="flex items-center border border-muted-foreground/30 w-32">
              <button 
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="w-10 h-12 flex items-center justify-center text-primary hover:bg-muted transition-colors"
              >
                <Minus size={16} />
              </button>
              <span className="flex-grow text-center font-medium">{quantity}</span>
              <button 
                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                className="w-10 h-12 flex items-center justify-center text-primary hover:bg-muted transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            
            <button 
              className="flex-grow bg-primary text-secondary font-bold h-12 hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest text-sm flex items-center justify-center gap-2"
              onClick={() => {
                if (!selectedSize) {
                  document.getElementById('size-error')?.classList.remove('hidden');
                  return;
                }
                // Add to cart logic here
                alert(`Added ${quantity}x ${product.name} (Size: ${selectedSize}) to cart!`);
              }}
            >
              <ShoppingBag size={18} />
              Add to Cart
            </button>
            
            <button className="w-12 h-12 border border-muted-foreground/30 flex items-center justify-center text-primary hover:border-primary hover:text-accent transition-colors">
              <Heart size={20} />
            </button>
          </div>

          {/* Trust Signals */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-muted-foreground/20 pt-8 mb-8">
            <div className="flex items-start gap-3">
              <Truck className="text-accent flex-shrink-0" size={20} />
              <div>
                <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-1">Fast Delivery</h4>
                <p className="text-xs text-muted-foreground">2-4 days across KSA & GCC.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <RotateCcw className="text-accent flex-shrink-0" size={20} />
              <div>
                <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-1">Easy Returns</h4>
                <p className="text-xs text-muted-foreground">14-day hassle-free returns.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <ShieldCheck className="text-accent flex-shrink-0" size={20} />
              <div>
                <h4 className="font-heading font-semibold text-sm uppercase tracking-wider mb-1">Secure Checkout</h4>
                <p className="text-xs text-muted-foreground">Apple Pay, Mada, Credit Card.</p>
              </div>
            </div>
          </div>

          {/* Details Accordion (Simplified) */}
          <div className="border-t border-muted-foreground/20">
            <div className="py-4 border-b border-muted-foreground/20">
              <h4 className="font-heading font-bold uppercase tracking-wider text-sm mb-4">Product Details</h4>
              <ul className="list-disc list-inside text-sm text-muted-foreground space-y-2">
                {product.features.map((feature, idx) => (
                  <li key={idx}>{feature}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      {/* Sticky Mobile CTA */}
      <div className="fixed bottom-0 left-0 right-0 bg-secondary border-t border-muted p-4 md:hidden z-40 flex gap-4 shadow-[0_-4px_10px_rgba(0,0,0,0.05)]">
        <button 
          className="flex-grow bg-primary text-secondary font-bold h-12 hover:bg-accent transition-colors uppercase tracking-widest text-sm flex items-center justify-center gap-2"
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          <ShoppingBag size={18} />
          Add to Cart - {product.price} SAR
        </button>
      </div>
    </div>
  );
}
