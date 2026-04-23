import { useRoute, Link } from "wouter";
import { ChevronLeft, Package, Truck, Check, Clock, X } from "lucide-react";
import { useGetOrder } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";
import { useLocation } from "wouter";

const STATUS_STEPS = ["pending", "processing", "shipped", "delivered"];

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const STATUS_ICONS: Record<string, any> = {
  pending: Clock, processing: Package, shipped: Truck, delivered: Check, cancelled: X,
};

export default function OrderDetail() {
  const [, params] = useRoute("/orders/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();

  if (!isAuthenticated) { navigate("/login"); return null; }

  const { data: order, isLoading } = useGetOrder({ params: { id } } as any);

  if (isLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" /></div>;
  if (!order) return <div className="text-center py-24"><p>Order not found</p></div>;

  const StatusIcon = STATUS_ICONS[order.status] || Package;
  const currentStep = STATUS_STEPS.indexOf(order.status);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/orders" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ChevronLeft size={16} /> Back to Orders
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl font-semibold">Order #{order.id}</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Placed on {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" })}
          </p>
        </div>
        <span className={`text-sm font-medium px-3 py-1.5 rounded-full capitalize self-start ${STATUS_COLORS[order.status] || "bg-muted text-muted-foreground"}`}>
          {order.status}
        </span>
      </div>

      {/* Progress tracker */}
      {order.status !== "cancelled" && (
        <div className="bg-card border border-border rounded-xl p-6 mb-6">
          <div className="flex items-center justify-between relative">
            <div className="absolute top-5 left-0 right-0 h-px bg-border" style={{ zIndex: 0 }} />
            {STATUS_STEPS.map((status, i) => {
              const isDone = currentStep >= i;
              const Icon = STATUS_ICONS[status] || Package;
              return (
                <div key={status} className="flex flex-col items-center gap-2 relative z-10">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${isDone ? "bg-foreground text-background" : "bg-muted text-muted-foreground"}`}>
                    <Icon size={16} />
                  </div>
                  <span className={`text-xs capitalize font-medium ${isDone ? "text-foreground" : "text-muted-foreground"}`}>{status}</span>
                </div>
              );
            })}
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          {/* Items */}
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-serif text-lg font-semibold mb-4">Items Ordered</h2>
            <div className="space-y-4">
              {(order.items ?? []).map((item: any) => (
                <div key={item.id} className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-lg bg-muted overflow-hidden flex-shrink-0">
                    {item.productImage && <img src={item.productImage} alt="" className="w-full h-full object-cover" />}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium line-clamp-2">{item.productName}</p>
                    <p className="text-xs text-muted-foreground mt-0.5">Qty: {item.quantity} × ₹{item.price?.toLocaleString()}</p>
                  </div>
                  <p className="text-sm font-semibold">₹{(item.quantity * item.price)?.toLocaleString()}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Shipping */}
          {order.shippingAddress && (
            <div className="bg-card border border-border rounded-xl p-6">
              <h2 className="font-serif text-lg font-semibold mb-4">Shipping Address</h2>
              <p className="text-sm font-medium">{order.shippingAddress.name}</p>
              <p className="text-sm text-muted-foreground">{order.shippingAddress.addressLine1}</p>
              {order.shippingAddress.addressLine2 && <p className="text-sm text-muted-foreground">{order.shippingAddress.addressLine2}</p>}
              <p className="text-sm text-muted-foreground">{order.shippingAddress.city}, {order.shippingAddress.state} — {order.shippingAddress.pincode}</p>
              <p className="text-sm text-muted-foreground">{order.shippingAddress.phone}</p>
            </div>
          )}
        </div>

        {/* Payment Summary */}
        <div>
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-serif text-lg font-semibold mb-4">Payment Summary</h2>
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{order.subtotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">Shipping</span>
                <span>{order.shippingCost === 0 ? "Free" : `₹${order.shippingCost}`}</span>
              </div>
              {order.discount > 0 && (
                <div className="flex justify-between text-green-600">
                  <span>Discount</span>
                  <span>-₹{order.discount?.toLocaleString()}</span>
                </div>
              )}
              <div className="border-t border-border pt-3 flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{order.total?.toLocaleString()}</span>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-border">
              <p className="text-xs text-muted-foreground">
                Payment: <span className="font-medium text-foreground capitalize">{order.paymentMethod?.replace("_", " ")}</span>
              </p>
              <p className="text-xs text-muted-foreground mt-1">
                Status: <span className={`font-medium capitalize ${order.paymentStatus === "paid" ? "text-green-600" : "text-orange-500"}`}>{order.paymentStatus}</span>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
