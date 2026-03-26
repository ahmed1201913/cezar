import { Link } from "react-router-dom";
import { Star, ShoppingBag } from "lucide-react";
import { Product } from "../data";
import { motion } from "motion/react";

interface ProductCardProps {
  key?: string | number;
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="group flex flex-col relative"
    >
      {/* Badges */}
      <div className="absolute top-3 left-3 z-10 flex flex-col gap-2">
        {product.isBestSeller && (
          <span className="bg-primary text-secondary text-[10px] font-bold uppercase tracking-wider px-2 py-1">
            Best Seller
          </span>
        )}
        {product.isNew && (
          <span className="bg-accent text-secondary text-[10px] font-bold uppercase tracking-wider px-2 py-1">
            New Arrival
          </span>
        )}
        {product.originalPrice && (
          <span className="bg-red-600 text-white text-[10px] font-bold uppercase tracking-wider px-2 py-1">
            Sale
          </span>
        )}
      </div>

      {/* Image Container */}
      <Link to={`/product/${product.id}`} className="relative aspect-[3/4] overflow-hidden bg-muted mb-4 block">
        <img 
          src={product.image} 
          alt={product.name} 
          className="object-cover w-full h-full transition-transform duration-700 group-hover:scale-105"
          loading="lazy"
          referrerPolicy="no-referrer"
        />
        
        {/* Quick Add Button (Desktop) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 hidden md:block">
          <button className="w-full bg-secondary text-primary font-medium py-3 text-sm hover:bg-primary hover:text-secondary transition-colors uppercase tracking-wider flex items-center justify-center gap-2">
            <ShoppingBag size={16} />
            Quick Add
          </button>
        </div>
      </Link>

      {/* Product Info */}
      <div className="flex flex-col flex-grow">
        <div className="flex justify-between items-start mb-1">
          <Link to={`/product/${product.id}`} className="font-medium text-primary hover:text-accent transition-colors line-clamp-1">
            {product.name}
          </Link>
        </div>
        
        <div className="flex items-center gap-1 mb-2">
          <div className="flex text-accent">
            {[...Array(5)].map((_, i) => (
              <Star key={i} size={12} fill={i < Math.floor(product.rating) ? "currentColor" : "none"} />
            ))}
          </div>
          <span className="text-xs text-muted-foreground">({product.reviews})</span>
        </div>

        <div className="flex items-center gap-2 mt-auto">
          <span className="font-semibold text-primary">{product.price} SAR</span>
          {product.originalPrice && (
            <span className="text-sm text-muted-foreground line-through">{product.originalPrice} SAR</span>
          )}
        </div>
        
        {/* Quick Add Button (Mobile) */}
        <button className="mt-3 w-full bg-primary text-secondary font-medium py-2.5 text-xs hover:bg-accent transition-colors uppercase tracking-wider flex items-center justify-center gap-2 md:hidden">
          <ShoppingBag size={14} />
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}
