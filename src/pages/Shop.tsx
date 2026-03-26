import { useState } from "react";
import { products } from "../data";
import { ProductCard } from "../components/ProductCard";
import { Filter, ChevronDown, Check } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function Shop() {
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [sortOrder, setSortOrder] = useState<"featured" | "price-low" | "price-high" | "newest">("featured");

  const categories = Array.from(new Set(products.map(p => p.category)));

  let filteredProducts = [...products];
  
  if (selectedCategory) {
    filteredProducts = filteredProducts.filter(p => p.category === selectedCategory);
  }

  if (sortOrder === "price-low") {
    filteredProducts.sort((a, b) => a.price - b.price);
  } else if (sortOrder === "price-high") {
    filteredProducts.sort((a, b) => b.price - a.price);
  } else if (sortOrder === "newest") {
    filteredProducts.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="text-center mb-12">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary uppercase tracking-tight mb-4">The Collection</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Discover our full range of premium menswear. Designed for the modern GCC lifestyle.</p>
      </div>

      {/* Toolbar */}
      <div className="flex flex-col md:flex-row justify-between items-center mb-8 pb-4 border-b border-muted-foreground/20 gap-4">
        <div className="flex items-center gap-4 w-full md:w-auto">
          <button 
            onClick={() => setIsFilterOpen(!isFilterOpen)}
            className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors"
          >
            <Filter size={18} />
            Filters {selectedCategory && `(1)`}
          </button>
          <span className="text-sm text-muted-foreground hidden md:inline-block">
            {filteredProducts.length} Products
          </span>
        </div>

        <div className="flex items-center gap-2 w-full md:w-auto justify-between md:justify-end">
          <span className="text-sm text-muted-foreground md:hidden">
            {filteredProducts.length} Products
          </span>
          <div className="relative group">
            <button className="flex items-center gap-2 text-sm font-medium uppercase tracking-wider hover:text-accent transition-colors">
              Sort By <ChevronDown size={16} />
            </button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-secondary border border-muted shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all z-20">
              <div className="py-2 flex flex-col">
                {[
                  { value: "featured", label: "Featured" },
                  { value: "newest", label: "Newest Arrivals" },
                  { value: "price-low", label: "Price: Low to High" },
                  { value: "price-high", label: "Price: High to Low" }
                ].map((option) => (
                  <button
                    key={option.value}
                    onClick={() => setSortOrder(option.value as any)}
                    className={`text-left px-4 py-2 text-sm hover:bg-muted transition-colors flex items-center justify-between ${sortOrder === option.value ? 'font-bold text-accent' : 'text-primary'}`}
                  >
                    {option.label}
                    {sortOrder === option.value && <Check size={14} />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Filters Sidebar */}
        <AnimatePresence>
          {(isFilterOpen || window.innerWidth >= 768) && (
            <motion.div 
              initial={{ width: 0, opacity: 0 }}
              animate={{ width: isFilterOpen ? 240 : 0, opacity: isFilterOpen ? 1 : 0 }}
              exit={{ width: 0, opacity: 0 }}
              className={`md:w-60 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden md:block md:w-0 overflow-hidden'}`}
            >
              <div className="space-y-8 sticky top-24">
                <div>
                  <h3 className="font-heading font-bold uppercase tracking-wider mb-4 border-b border-muted pb-2">Category</h3>
                  <ul className="space-y-3">
                    <li>
                      <button 
                        onClick={() => setSelectedCategory(null)}
                        className={`text-sm flex items-center gap-2 transition-colors ${selectedCategory === null ? 'font-bold text-accent' : 'text-muted-foreground hover:text-primary'}`}
                      >
                        <div className={`w-4 h-4 border flex items-center justify-center ${selectedCategory === null ? 'border-accent bg-accent text-secondary' : 'border-muted-foreground'}`}>
                          {selectedCategory === null && <Check size={12} />}
                        </div>
                        All Categories
                      </button>
                    </li>
                    {categories.map(category => (
                      <li key={category}>
                        <button 
                          onClick={() => setSelectedCategory(category)}
                          className={`text-sm flex items-center gap-2 transition-colors ${selectedCategory === category ? 'font-bold text-accent' : 'text-muted-foreground hover:text-primary'}`}
                        >
                          <div className={`w-4 h-4 border flex items-center justify-center ${selectedCategory === category ? 'border-accent bg-accent text-secondary' : 'border-muted-foreground'}`}>
                            {selectedCategory === category && <Check size={12} />}
                          </div>
                          {category}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
                
                {/* Add more filters here like Size, Color, Price Range if needed */}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Product Grid */}
        <div className="flex-grow">
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-x-4 gap-y-10 md:gap-x-8">
              {filteredProducts.map((product, idx) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <p className="text-lg text-muted-foreground mb-4">No products found matching your criteria.</p>
              <button 
                onClick={() => setSelectedCategory(null)}
                className="bg-primary text-secondary font-bold px-8 py-3 hover:bg-accent transition-colors uppercase tracking-widest text-sm"
              >
                Clear Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
