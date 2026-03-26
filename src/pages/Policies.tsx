export function Policies() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-20">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-heading font-bold text-primary uppercase tracking-tight mb-4">Policies</h1>
        <p className="text-muted-foreground max-w-2xl mx-auto">Shipping, Returns, and Privacy Information.</p>
      </div>

      <div className="space-y-16">
        <section>
          <h2 className="text-2xl font-heading font-bold uppercase tracking-wider mb-6 pb-2 border-b border-muted-foreground/20">Shipping Policy</h2>
          <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
            <p><strong>Processing Time:</strong> All orders are processed within 1-2 business days. Orders are not shipped or delivered on weekends or holidays.</p>
            <p><strong>Shipping Rates & Delivery Estimates:</strong></p>
            <ul className="list-disc list-inside ml-4 space-y-2">
              <li><strong>Saudi Arabia:</strong> Standard Delivery (2-4 business days) - 35 SAR. Free shipping on orders over 500 SAR.</li>
              <li><strong>GCC Countries:</strong> Standard Delivery (3-7 business days) - 60 SAR.</li>
            </ul>
            <p><strong>Shipment Confirmation & Order Tracking:</strong> You will receive a Shipment Confirmation email once your order has shipped containing your tracking number(s). The tracking number will be active within 24 hours.</p>
            <p><strong>Customs, Duties and Taxes:</strong> CEZAR is not responsible for any customs and taxes applied to your order. All fees imposed during or after shipping are the responsibility of the customer (tariffs, taxes, etc.).</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold uppercase tracking-wider mb-6 pb-2 border-b border-muted-foreground/20">Return & Refund Policy</h2>
          <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
            <p>We want you to be completely satisfied with your purchase. If you are not entirely happy, we're here to help.</p>
            <p><strong>Returns:</strong> You have 14 calendar days to return an item from the date you received it. To be eligible for a return, your item must be unused, unwashed, and in the same condition that you received it. Your item must be in the original packaging with all tags attached.</p>
            <p><strong>Refunds:</strong> Once we receive your item, we will inspect it and notify you that we have received your returned item. We will immediately notify you on the status of your refund after inspecting the item. If your return is approved, we will initiate a refund to your credit card (or original method of payment). You will receive the credit within a certain amount of days, depending on your card issuer's policies.</p>
            <p><strong>Shipping for Returns:</strong> You will be responsible for paying for your own shipping costs for returning your item. Shipping costs are non-refundable. If you receive a refund, the cost of return shipping will be deducted from your refund.</p>
            <p><strong>Exchanges:</strong> If you need to exchange an item for a different size or color, please contact our support team via WhatsApp or email to arrange the exchange.</p>
          </div>
        </section>

        <section>
          <h2 className="text-2xl font-heading font-bold uppercase tracking-wider mb-6 pb-2 border-b border-muted-foreground/20">Privacy Policy</h2>
          <div className="space-y-4 text-muted-foreground text-sm leading-relaxed">
            <p>This Privacy Policy describes how your personal information is collected, used, and shared when you visit or make a purchase from CEZAR.</p>
            <p><strong>Personal Information We Collect:</strong> When you visit the Site, we automatically collect certain information about your device, including information about your web browser, IP address, time zone, and some of the cookies that are installed on your device. Additionally, as you browse the Site, we collect information about the individual web pages or products that you view, what websites or search terms referred you to the Site, and information about how you interact with the Site.</p>
            <p><strong>How Do We Use Your Personal Information?</strong> We use the Order Information that we collect generally to fulfill any orders placed through the Site (including processing your payment information, arranging for shipping, and providing you with invoices and/or order confirmations). Additionally, we use this Order Information to communicate with you, screen our orders for potential risk or fraud, and when in line with the preferences you have shared with us, provide you with information or advertising relating to our products or services.</p>
            <p><strong>Data Retention:</strong> When you place an order through the Site, we will maintain your Order Information for our records unless and until you ask us to delete this information.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
