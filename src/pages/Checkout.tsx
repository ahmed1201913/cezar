import { useState } from "react";
import { Link } from "react-router-dom";
import { products } from "../data";
import { ChevronRight, ShieldCheck, Lock, CreditCard } from "lucide-react";

export function Checkout() {
  const [step, setStep] = useState(1);
  
  // Dummy cart items
  const cartItems = [
    { product: products[0], quantity: 1, size: "M" },
    { product: products[3], quantity: 2, size: "L" }
  ];

  const subtotal = cartItems.reduce((acc, item) => acc + (item.product.price * item.quantity), 0);
  const shipping = subtotal > 500 ? 0 : 35;
  const total = subtotal + shipping;

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Checkout Form */}
        <div className="w-full lg:w-3/5">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-primary uppercase tracking-tight mb-8">Checkout</h1>
          
          {/* Breadcrumbs */}
          <nav className="flex text-xs text-muted-foreground mb-8 uppercase tracking-wider">
            <Link to="/cart" className="hover:text-primary transition-colors">Cart</Link>
            <ChevronRight size={14} className="mx-2" />
            <span className={`${step === 1 ? 'text-primary font-medium' : 'hover:text-primary transition-colors cursor-pointer'}`} onClick={() => setStep(1)}>Information</span>
            <ChevronRight size={14} className="mx-2" />
            <span className={`${step === 2 ? 'text-primary font-medium' : 'text-muted-foreground'}`}>Shipping</span>
            <ChevronRight size={14} className="mx-2" />
            <span className={`${step === 3 ? 'text-primary font-medium' : 'text-muted-foreground'}`}>Payment</span>
          </nav>

          {step === 1 && (
            <div className="space-y-8">
              <div>
                <h2 className="font-heading font-bold uppercase tracking-wider text-lg mb-4">Contact Information</h2>
                <input 
                  type="email" 
                  placeholder="Email or mobile phone number" 
                  className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors mb-2"
                />
                <div className="flex items-center gap-2">
                  <input type="checkbox" id="newsletter" className="accent-primary" />
                  <label htmlFor="newsletter" className="text-sm text-muted-foreground">Email me with news and offers</label>
                </div>
              </div>

              <div>
                <h2 className="font-heading font-bold uppercase tracking-wider text-lg mb-4">Shipping Address</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <input type="text" placeholder="First name" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                  <input type="text" placeholder="Last name" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                </div>
                <input type="text" placeholder="Address" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors mb-4" />
                <input type="text" placeholder="Apartment, suite, etc. (optional)" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors mb-4" />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <input type="text" placeholder="City" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                  <select className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors bg-secondary">
                    <option>Saudi Arabia</option>
                    <option>UAE</option>
                    <option>Kuwait</option>
                    <option>Qatar</option>
                    <option>Bahrain</option>
                    <option>Oman</option>
                  </select>
                  <input type="text" placeholder="Postal code" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                </div>
                <input type="tel" placeholder="Phone" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
              </div>

              <div className="flex justify-end">
                <button 
                  onClick={() => setStep(2)}
                  className="bg-primary text-secondary font-bold px-8 py-4 hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest text-sm"
                >
                  Continue to Shipping
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-8">
              <div className="border border-muted-foreground/20 rounded-sm p-4 text-sm">
                <div className="flex justify-between border-b border-muted-foreground/20 pb-4 mb-4">
                  <div className="flex gap-4">
                    <span className="text-muted-foreground w-16">Contact</span>
                    <span>user@example.com</span>
                  </div>
                  <button onClick={() => setStep(1)} className="text-accent hover:text-primary transition-colors">Change</button>
                </div>
                <div className="flex justify-between">
                  <div className="flex gap-4">
                    <span className="text-muted-foreground w-16">Ship to</span>
                    <span>123 Main St, Riyadh, Saudi Arabia</span>
                  </div>
                  <button onClick={() => setStep(1)} className="text-accent hover:text-primary transition-colors">Change</button>
                </div>
              </div>

              <div>
                <h2 className="font-heading font-bold uppercase tracking-wider text-lg mb-4">Shipping Method</h2>
                <div className="border border-primary rounded-sm p-4 flex justify-between items-center bg-muted/30">
                  <div className="flex items-center gap-3">
                    <input type="radio" name="shipping" id="standard" defaultChecked className="accent-primary" />
                    <label htmlFor="standard" className="font-medium">Standard Delivery (2-4 Business Days)</label>
                  </div>
                  <span className="font-bold">{shipping === 0 ? "Free" : `${shipping} SAR`}</span>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button onClick={() => setStep(1)} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                  <ChevronRight size={16} className="rotate-180" /> Return to Information
                </button>
                <button 
                  onClick={() => setStep(3)}
                  className="bg-primary text-secondary font-bold px-8 py-4 hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest text-sm"
                >
                  Continue to Payment
                </button>
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-8">
              <div className="border border-muted-foreground/20 rounded-sm p-4 text-sm">
                <div className="flex justify-between border-b border-muted-foreground/20 pb-4 mb-4">
                  <div className="flex gap-4">
                    <span className="text-muted-foreground w-16">Contact</span>
                    <span>user@example.com</span>
                  </div>
                  <button onClick={() => setStep(1)} className="text-accent hover:text-primary transition-colors">Change</button>
                </div>
                <div className="flex justify-between border-b border-muted-foreground/20 pb-4 mb-4">
                  <div className="flex gap-4">
                    <span className="text-muted-foreground w-16">Ship to</span>
                    <span>123 Main St, Riyadh, Saudi Arabia</span>
                  </div>
                  <button onClick={() => setStep(1)} className="text-accent hover:text-primary transition-colors">Change</button>
                </div>
                <div className="flex justify-between">
                  <div className="flex gap-4">
                    <span className="text-muted-foreground w-16">Method</span>
                    <span>Standard Delivery</span>
                  </div>
                  <button onClick={() => setStep(2)} className="text-accent hover:text-primary transition-colors">Change</button>
                </div>
              </div>

              <div>
                <h2 className="font-heading font-bold uppercase tracking-wider text-lg mb-2">Payment</h2>
                <p className="text-sm text-muted-foreground mb-4">All transactions are secure and encrypted.</p>
                
                <div className="border border-muted-foreground/20 rounded-sm overflow-hidden">
                  <div className="p-4 border-b border-muted-foreground/20 bg-muted/30 flex items-center gap-3">
                    <input type="radio" name="payment" id="cc" defaultChecked className="accent-primary" />
                    <label htmlFor="cc" className="font-medium flex-grow">Credit Card</label>
                    <div className="flex gap-1">
                      <CreditCard size={24} className="text-muted-foreground" />
                    </div>
                  </div>
                  <div className="p-4 bg-secondary space-y-4">
                    <div className="relative">
                      <input type="text" placeholder="Card number" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                      <Lock size={16} className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
                    </div>
                    <input type="text" placeholder="Name on card" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                    <div className="grid grid-cols-2 gap-4">
                      <input type="text" placeholder="Expiration date (MM / YY)" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                      <input type="text" placeholder="Security code" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
                    </div>
                  </div>
                  
                  <div className="p-4 border-t border-muted-foreground/20 flex items-center gap-3">
                    <input type="radio" name="payment" id="apple" className="accent-primary" />
                    <label htmlFor="apple" className="font-medium flex-grow">Apple Pay</label>
                  </div>
                  
                  <div className="p-4 border-t border-muted-foreground/20 flex items-center gap-3">
                    <input type="radio" name="payment" id="mada" className="accent-primary" />
                    <label htmlFor="mada" className="font-medium flex-grow">Mada</label>
                  </div>
                  
                  <div className="p-4 border-t border-muted-foreground/20 flex items-center gap-3">
                    <input type="radio" name="payment" id="cod" className="accent-primary" />
                    <label htmlFor="cod" className="font-medium flex-grow">Cash on Delivery (COD)</label>
                  </div>
                </div>
              </div>

              <div className="flex justify-between items-center">
                <button onClick={() => setStep(2)} className="text-sm text-muted-foreground hover:text-primary transition-colors flex items-center gap-1">
                  <ChevronRight size={16} className="rotate-180" /> Return to Shipping
                </button>
                <button 
                  className="bg-primary text-secondary font-bold px-8 py-4 hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest text-sm flex items-center gap-2"
                  onClick={() => alert("Order placed successfully!")}
                >
                  <Lock size={16} />
                  Pay {total} SAR
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Order Summary Sidebar */}
        <div className="w-full lg:w-2/5">
          <div className="bg-muted/30 p-6 border border-muted-foreground/10 sticky top-24">
            <h2 className="font-heading font-bold uppercase tracking-wider text-lg mb-6 border-b border-muted-foreground/20 pb-4">Order Summary</h2>
            
            <div className="space-y-4 mb-6 border-b border-muted-foreground/20 pb-6">
              {cartItems.map((item, idx) => (
                <div key={idx} className="flex gap-4">
                  <div className="relative w-16 h-20 bg-muted flex-shrink-0">
                    <img src={item.product.image} alt={item.product.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    <span className="absolute -top-2 -right-2 bg-primary text-secondary text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                      {item.quantity}
                    </span>
                  </div>
                  <div className="flex-grow">
                    <h4 className="font-medium text-sm line-clamp-1">{item.product.name}</h4>
                    <p className="text-xs text-muted-foreground">Size: {item.size}</p>
                  </div>
                  <span className="font-medium text-sm">{item.product.price * item.quantity} SAR</span>
                </div>
              ))}
            </div>
            
            <div className="space-y-4 mb-6 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span className="font-medium">{subtotal} SAR</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className="font-medium">{shipping === 0 ? "Free" : `${shipping} SAR`}</span>
              </div>
            </div>
            
            <div className="flex justify-between items-center border-t border-muted-foreground/20 pt-4 mb-8">
              <span className="font-heading font-bold uppercase tracking-wider">Total</span>
              <div className="flex items-end gap-2">
                <span className="text-xs text-muted-foreground mb-1">SAR</span>
                <span className="text-2xl font-bold text-primary">{total}</span>
              </div>
            </div>
            
            <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
              <ShieldCheck size={16} className="text-accent" />
              <span>Secure Checkout Guaranteed</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
