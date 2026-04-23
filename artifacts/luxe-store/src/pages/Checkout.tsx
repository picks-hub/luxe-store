import { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { Check, QrCode } from "lucide-react";
import { useGetCart, useCreateOrder, useValidateCoupon, useGetSettings } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

type PaymentMethod = "cod" | "upi";

export default function Checkout() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const { data: cart } = useGetCart();
  const { data: settings } = useGetSettings();
  const createOrder = useCreateOrder();
  const applyCoupon = useValidateCoupon();

  const [step, setStep] = useState(1);
  const [address, setAddress] = useState({ name: "", phone: "", addressLine1: "", addressLine2: "", city: "", state: "", pincode: "" });
  const [payment, setPayment] = useState<PaymentMethod>("cod");
  const [couponCode, setCouponCode] = useState("");
  const [couponDiscount, setCouponDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState<any>(null);

  if (!isAuthenticated) { navigate("/login"); return null; }

  const items = cart?.items ?? [];
  const subtotal = cart?.subtotal ?? 0;
  const shipping = subtotal >= 999 ? 0 : 99;
  const discount = couponDiscount;
  const total = Math.max(0, subtotal + shipping - discount);

  const handleApplyCoupon = () => {
    if (!couponCode.trim()) return;
    applyCoupon.mutate({ data: { code: couponCode, orderAmount: subtotal } } as any, {
      onSuccess: (data: any) => {
        setCouponDiscount(data.discountAmount);
        setCouponApplied(true);
        toast.success(`Coupon applied! You save ₹${data.discountAmount}`);
      },
      onError: (err: any) => toast.error(err?.data?.error || "Invalid coupon"),
    });
  };

  const handlePlaceOrder = () => {
    createOrder.mutate({
      data: {
        shippingAddress: address,
        paymentMethod: payment,
        couponCode: couponApplied ? couponCode : undefined,
      }
    } as any, {
      onSuccess: (data: any) => {
        setOrderPlaced(data);
        setStep(4);
      },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to place order"),
    });
  };

  if (step === 4 && orderPlaced) {
    return (
      <div className="min-h-[70vh] flex items-center justify-center px-4">
        <motion.div initial={{ scale: 0.8, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="text-center max-w-md">
          <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
            <Check className="text-green-600" size={36} />
          </div>
          <h2 className="font-serif text-3xl font-semibold mb-3">Order Placed!</h2>
          <p className="text-muted-foreground mb-2">Order #{orderPlaced.id}</p>
          <p className="text-sm text-muted-foreground mb-8">
            Thank you for your order. We'll send you a confirmation shortly.
          </p>
          {payment === "upi" && settings?.upiId && (
            <div className="bg-card border border-border rounded-xl p-6 mb-6 text-left">
              <div className="flex items-center gap-2 mb-3">
                <QrCode size={18} className="text-foreground" />
                <p className="font-medium">Complete UPI Payment</p>
              </div>
              <p className="text-sm text-muted-foreground mb-3">Send ₹{total.toLocaleString()} to:</p>
              <p className="font-mono text-sm bg-muted px-3 py-2 rounded">{settings.upiId}</p>
              <p className="text-xs text-muted-foreground mt-2">Use order #{orderPlaced.id} as reference</p>
            </div>
          )}
          <div className="flex gap-3 justify-center">
            <Link href={`/orders/${orderPlaced.id}`} className="px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg">
              Track Order
            </Link>
            <Link href="/products" className="px-6 py-3 border border-border text-sm font-medium rounded-lg hover:bg-muted transition-colors">
              Continue Shopping
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  const steps = ["Address", "Payment", "Review"];

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold mb-8">Checkout</h1>

      {/* Steps indicator */}
      <div className="flex items-center gap-2 mb-10">
        {steps.map((label, i) => {
          const s = i + 1;
          return (
            <div key={label} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${step > s ? "bg-green-500 text-white" : step === s ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>
                {step > s ? <Check size={14} /> : s}
              </div>
              <span className={`text-sm hidden sm:block ${step === s ? "font-medium" : "text-muted-foreground"}`}>{label}</span>
              {i < steps.length - 1 && <div className="flex-1 h-px bg-border mx-2 min-w-[24px]" />}
            </div>
          );
        })}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {/* Step 1: Address */}
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-serif text-xl font-semibold mb-6">Shipping Address</h2>
              <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider mb-2">Full Name</label>
                    <input value={address.name} onChange={e => setAddress(a => ({ ...a, name: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Full name" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider mb-2">Phone</label>
                    <input value={address.phone} onChange={e => setAddress(a => ({ ...a, phone: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Phone number" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider mb-2">Address Line 1</label>
                  <input value={address.addressLine1} onChange={e => setAddress(a => ({ ...a, addressLine1: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="House/Flat/Office no., Street" />
                </div>
                <div>
                  <label className="block text-xs font-medium uppercase tracking-wider mb-2">Address Line 2</label>
                  <input value={address.addressLine2} onChange={e => setAddress(a => ({ ...a, addressLine2: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="Locality, Area (optional)" />
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider mb-2">City</label>
                    <input value={address.city} onChange={e => setAddress(a => ({ ...a, city: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="City" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider mb-2">State</label>
                    <input value={address.state} onChange={e => setAddress(a => ({ ...a, state: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="State" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium uppercase tracking-wider mb-2">Pincode</label>
                    <input value={address.pincode} onChange={e => setAddress(a => ({ ...a, pincode: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="6-digit pincode" />
                  </div>
                </div>
              </div>
              <button
                onClick={() => {
                  if (!address.name || !address.phone || !address.addressLine1 || !address.city || !address.state || !address.pincode) {
                    toast.error("Please fill all required fields");
                    return;
                  }
                  setStep(2);
                }}
                className="mt-6 w-full py-3 bg-foreground text-background font-medium text-sm uppercase tracking-widest rounded-lg hover:bg-foreground/90 transition-colors"
              >
                Continue to Payment
              </button>
            </motion.div>
          )}

          {/* Step 2: Payment */}
          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-serif text-xl font-semibold mb-6">Payment Method</h2>
              <div className="bg-card border border-border rounded-xl p-6 space-y-4">
                {[
                  { id: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives" },
                  { id: "upi", label: "UPI / QR Code", desc: `Pay via UPI to ${settings?.upiId || "luxestore@upi"}` },
                ].map(opt => (
                  <label key={opt.id} className={`flex items-start gap-4 p-4 rounded-lg border-2 cursor-pointer transition-colors ${payment === opt.id ? "border-foreground bg-muted" : "border-border hover:border-foreground/30"}`}>
                    <input type="radio" name="payment" value={opt.id} checked={payment === opt.id} onChange={() => setPayment(opt.id as PaymentMethod)} className="mt-0.5" />
                    <div>
                      <p className="font-medium text-sm">{opt.label}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">{opt.desc}</p>
                    </div>
                  </label>
                ))}

                {payment === "upi" && settings?.upiId && (
                  <div className="p-4 bg-muted rounded-lg">
                    <div className="flex items-center gap-2 mb-2">
                      <QrCode size={16} />
                      <p className="text-sm font-medium">UPI Payment Details</p>
                    </div>
                    <p className="text-sm text-muted-foreground">After placing order, pay to: <strong className="text-foreground font-mono">{settings.upiId}</strong></p>
                  </div>
                )}

                {/* Coupon */}
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-medium mb-3">Have a coupon?</p>
                  <div className="flex gap-2">
                    <input
                      value={couponCode}
                      onChange={e => setCouponCode(e.target.value.toUpperCase())}
                      disabled={couponApplied}
                      placeholder="Enter coupon code"
                      className="flex-1 px-4 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring font-mono disabled:opacity-60"
                    />
                    {couponApplied ? (
                      <button onClick={() => { setCouponApplied(false); setCouponDiscount(0); setCouponCode(""); }} className="px-4 py-2.5 text-sm border border-border rounded-lg hover:bg-muted transition-colors">Remove</button>
                    ) : (
                      <button onClick={handleApplyCoupon} disabled={applyCoupon.isPending} className="px-4 py-2.5 text-sm bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50">Apply</button>
                    )}
                  </div>
                  {couponApplied && <p className="text-xs text-green-600 mt-2">✓ Coupon applied — you save ₹{couponDiscount}</p>}
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)} className="px-6 py-3 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">Back</button>
                <button onClick={() => setStep(3)} className="flex-1 py-3 bg-foreground text-background font-medium text-sm uppercase tracking-widest rounded-lg hover:bg-foreground/90 transition-colors">Review Order</button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Review */}
          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
              <h2 className="font-serif text-xl font-semibold mb-6">Review Your Order</h2>
              <div className="bg-card border border-border rounded-xl p-6 mb-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">Shipping To</p>
                <p className="text-sm font-medium">{address.name}</p>
                <p className="text-sm text-muted-foreground">{address.addressLine1}{address.addressLine2 ? `, ${address.addressLine2}` : ""}</p>
                <p className="text-sm text-muted-foreground">{address.city}, {address.state} — {address.pincode}</p>
                <p className="text-sm text-muted-foreground">{address.phone}</p>
              </div>
              <div className="bg-card border border-border rounded-xl p-6 mb-4">
                <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground mb-4">Items ({items.length})</p>
                <div className="space-y-3">
                  {items.map((item: any) => (
                    <div key={item.id} className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded bg-muted overflow-hidden flex-shrink-0">
                        {item.images?.[0] && <img src={item.images[0]} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium truncate">{item.name}</p>
                        <p className="text-xs text-muted-foreground">Qty: {item.quantity}</p>
                      </div>
                      <p className="text-sm font-medium">₹{((item.salePrice ?? item.price) * item.quantity).toLocaleString()}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex gap-3">
                <button onClick={() => setStep(2)} className="px-6 py-3 border border-border rounded-lg text-sm font-medium hover:bg-muted transition-colors">Back</button>
                <button
                  onClick={handlePlaceOrder}
                  disabled={createOrder.isPending}
                  className="flex-1 py-3 bg-foreground text-background font-medium text-sm uppercase tracking-widest rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50"
                >
                  {createOrder.isPending ? "Placing Order..." : `Place Order — ₹${total.toLocaleString()}`}
                </button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div>
          <div className="bg-card border border-border rounded-xl p-6 sticky top-20">
            <h3 className="font-serif text-lg font-semibold mb-4">Price Details</h3>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal ({cart?.itemCount} items)</span>
                <span>₹{subtotal.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span className={shipping === 0 ? "text-green-600" : ""}>{shipping === 0 ? "Free" : `₹${shipping}`}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Coupon Discount</span>
                  <span>-₹{discount.toLocaleString()}</span>
                </div>
              )}
              <div className="border-t border-border pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{total.toLocaleString()}</span>
              </div>
            </div>
            {subtotal >= 999 && <p className="text-xs text-green-600 mt-3">✓ You qualify for free shipping</p>}
          </div>
        </div>
      </div>
    </div>
  );
}
