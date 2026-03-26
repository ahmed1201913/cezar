import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const faqs = [
    {
      question: "How long does shipping take?",
      answer: "We offer fast delivery across Saudi Arabia and the GCC. Standard shipping typically takes 2-4 business days. Express shipping options are available at checkout."
    },
    {
      question: "What is your return policy?",
      answer: "We offer a hassle-free 14-day return policy. If you're not completely satisfied with your purchase, you can return it within 14 days of delivery for a full refund or exchange, provided the item is unworn, unwashed, and still has all original tags attached."
    },
    {
      question: "Do you ship internationally?",
      answer: "Currently, we ship to Saudi Arabia, UAE, Kuwait, Qatar, Bahrain, and Oman. We are working on expanding our shipping destinations in the near future."
    },
    {
      question: "How do I know my size?",
      answer: "We provide detailed size guides on every product page. If you're between sizes, we generally recommend sizing up for a more relaxed fit, or sizing down for a tailored look. You can also contact our support team via WhatsApp for personalized sizing advice."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept all major credit cards (Visa, Mastercard, Amex), Apple Pay, Mada, and Cash on Delivery (COD) for orders within Saudi Arabia."
    },
    {
      question: "Are your thobes custom-made or ready-to-wear?",
      answer: "Our thobes are ready-to-wear, meticulously designed and tailored to fit standard sizing perfectly. We use premium fabrics and construction techniques typically found in bespoke tailoring."
    }
  ];

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary uppercase tracking-tight mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Find answers to common questions about our products, shipping, and returns.</p>
      </div>

      <div className="space-y-4">
        {faqs.map((faq, idx) => (
          <div key={idx} className="border border-muted-foreground/20 rounded-sm overflow-hidden">
            <button
              onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              className="w-full flex justify-between items-center p-6 text-left bg-secondary hover:bg-muted/30 transition-colors"
            >
              <span className="font-heading font-bold uppercase tracking-wider text-sm">{faq.question}</span>
              {openIndex === idx ? (
                <ChevronUp size={20} className="text-accent flex-shrink-0 ml-4" />
              ) : (
                <ChevronDown size={20} className="text-muted-foreground flex-shrink-0 ml-4" />
              )}
            </button>
            <AnimatePresence>
              {openIndex === idx && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.3 }}
                >
                  <div className="p-6 pt-0 text-muted-foreground text-sm leading-relaxed border-t border-muted-foreground/10">
                    {faq.answer}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>

      <div className="mt-16 text-center bg-muted p-8">
        <h2 className="font-heading font-bold uppercase tracking-wider mb-4">Still have questions?</h2>
        <p className="text-muted-foreground text-sm mb-6">Our customer support team is ready to assist you.</p>
        <a href="https://wa.me/1234567890" target="_blank" rel="noopener noreferrer" className="inline-block bg-primary text-secondary font-bold px-8 py-4 hover:bg-accent hover:text-secondary transition-colors uppercase tracking-widest text-sm">
          Chat on WhatsApp
        </a>
      </div>
    </div>
  );
}
