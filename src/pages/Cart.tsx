import { Link } from "react-router-dom";
import { products } from "../data";
import { Minus, Plus, X, ArrowRight, ShieldCheck } from "lucide-react";
import { ProductCard } from "../components/ProductCard";

export function Cart() {
  // Dummy cart items
  const cartItems = [
    { product: products[0], quantity: 1, size: "M" },
    { product: products[3], quantity: 2, size: "L" }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 35;
  const total = subtotal + shipping;

  const upsellProducts = products.filter(p => p.category === "Accessories").slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary uppercase tracking-tight mb-8">Your Cart</h1>

      <div className="flex flex-col lg:flex-row gap-12">
        {/* Cart Items */}
        <div className="w-full lg:w-2/3">
          {cartItems.length > 0 ? (
            <div className="border-t border-muted-foreground/20">
              {cartItems.map((item, idx) => (
                <div key={idx} className="py-6 border-b border-muted-foreground/20 flex gap-6">
                  <Link to={`/product/${item.product.id}`} className="w-24 h-32 flex-shrink-0 bg-muted">
                    <img 
                      src={item.product.image} 
                      alt={item.product.name} 
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </Link>
                  
                  <div className="flex-grow flex flex-col">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <Link to={`/product/${item.product.id}`} className="font-medium text-primary hover:text-accent transition-colors">
                          {item.product.name}
                        </Link>
                        <p className="text-sm text-muted-foreground mt-1">Size: {item.size}</p>
                      </div>
                      <button className="text-muted-foreground hover:text-red-500 transition-colors">
                        <X size={20} />
                      </button>
                    </div>
                    
                    <div className="flex justify-between items-end mt-auto">
                      <div className="flex items-center border border-muted-foreground/30 w-24">
                        <button className="w-8 h-8 flex items-center justify-center text-primary hover:bg-muted transition-colors">
                          <Minus size={14} />
                        </button>
                        <span className="flex-grow text-center text-sm font-medium">{item.quantity}</span>
                        <button className="w-8 h-8 flex items-center justify-center text-primary hover:bg-muted transition-colors">
                          <Plus size={14} />
                        </button>
                      </div>
                      <span className="font-bold text-primary">{item.product.price * item.quantity} SAR</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 border-y border-muted-foreground/20">
              <p className="text-lg text-muted-foreground mb-6">Your cart is currently empty.</p>
              <Link 
                to="/shop" 
                className="inline-flex items-center justify-center bg-primary text-secondary font-bold px-8 py-4 text-sm hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest"
              >
                Continue Shopping
              </Link>
            </div>
          )}
        </div>

        {/* Order Summary */}
        <div className="w-full lg:w-1/3">
          <div className="bg-muted/50 p-6 border border-muted-foreground/10 sticky top-24">
            <h2 className="font-heading font-bold uppercase tracking-wider text-lg mb-6 border-b border-muted-foreground/20 pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{subtotal} SAR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">{shipping === 0 ? "Free" : `${shipping} SAR`}</span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-accent italic">Add {500 - subtotal} SAR more to get free shipping!</p>
              )}
            </div>
            
            <div className="flex justify-between items-center border-t border-muted-foreground/20 pt-4 mb-8">
              <span className="font-heading font-bold uppercase tracking-wider">Total</span>
              <span className="text-2xl font-bold text-primary">{total} SAR</span>
            </div>
            
            <Link 
              to="/checkout" 
              className="w-full bg-primary text-secondary font-bold py-4 hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest text-sm flex items-center justify-center gap-2 mb-4"
            >
              Proceed to Checkout
              <ArrowRight size={18} />
            </Link>
            
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck size={16} className="text-accent" />
              <span>Secure Checkout Guaranteed</span>
            </div>
          </div>
        </div>
      </div>

      {/* Upsell Section */}
      {cartItems.length > 0 && (
        <div className="mt-24">
          <h2 className="text-2xl md:text-3xl font-heading font-bold text-primary uppercase tracking-tight mb-8 text-center">Complete Your Look</h2>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-10 md:gap-x-8">
            {upsellProducts.map(product => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
