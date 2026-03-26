import { Mail, Phone, MapPin, MessageCircle } from "lucide-react";

export function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary uppercase tracking-tight mb-4">Contact Us</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">We're here to help. Reach out to us for any inquiries regarding your order, sizing, or our products.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-24">
        <div>
          <h2 className="text-2xl font-heading font-bold uppercase tracking-wider mb-8">Get In Touch</h2>
          
          <div className="space-y-8 mb-12">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0">
                <Phone className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold uppercase tracking-wider text-sm mb-1">Phone</h3>
                <p className="text-muted-foreground mb-1">+966 50 123 4567</p>
                <p className="text-xs text-muted-foreground">Sat-Thu, 9am - 6pm (AST)</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0">
                <MessageCircle className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold uppercase tracking-wider text-sm mb-1">WhatsApp</h3>
                <p className="text-muted-foreground mb-1">+966 50 123 4567</p>
                <p className="text-xs text-muted-foreground">Fastest response time</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0">
                <Mail className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold uppercase tracking-wider text-sm mb-1">Email</h3>
                <p className="text-muted-foreground">support@cezar.com</p>
              </div>
            </div>
            
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 bg-muted flex items-center justify-center flex-shrink-0">
                <MapPin className="text-primary" size={24} />
              </div>
              <div>
                <h3 className="font-heading font-bold uppercase tracking-wider text-sm mb-1">Headquarters</h3>
                <p className="text-muted-foreground">Olaya Street, Riyadh<br />Saudi Arabia</p>
              </div>
            </div>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-heading font-bold uppercase tracking-wider mb-8">Send a Message</h2>
          <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div>
                <label htmlFor="firstName" className="block text-xs font-bold uppercase tracking-wider mb-2">First Name</label>
                <input type="text" id="firstName" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" required />
              </div>
              <div>
                <label htmlFor="lastName" className="block text-xs font-bold uppercase tracking-wider mb-2">Last Name</label>
                <input type="text" id="lastName" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" required />
              </div>
            </div>
            
            <div>
              <label htmlFor="email" className="block text-xs font-bold uppercase tracking-wider mb-2">Email Address</label>
              <input type="email" id="email" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" required />
            </div>
            
            <div>
              <label htmlFor="orderNumber" className="block text-xs font-bold uppercase tracking-wider mb-2">Order Number (Optional)</label>
              <input type="text" id="orderNumber" className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors" />
            </div>
            
            <div>
              <label htmlFor="message" className="block text-xs font-bold uppercase tracking-wider mb-2">Message</label>
              <textarea id="message" rows={5} className="w-full border border-muted-foreground/30 px-4 py-3 text-sm focus:outline-none focus:border-primary transition-colors resize-none" required></textarea>
            </div>
            
            <button type="submit" className="w-full bg-primary text-secondary font-bold px-8 py-4 hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest text-sm">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
