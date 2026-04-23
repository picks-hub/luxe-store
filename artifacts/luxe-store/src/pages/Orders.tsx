import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Package, ChevronRight } from "lucide-react";
import { useListOrders } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function Orders() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const { data: orders, isLoading } = useListOrders();

  if (!isAuthenticated) { navigate("/login"); return null; }

  if (isLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" /></div>;

  const list = orders ?? [];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold mb-8">My Orders</h1>

      {list.length === 0 ? (
        <div className="text-center py-24">
          <Package size={48} className="mx-auto text-muted-foreground mb-4" />
          <h2 className="font-serif text-2xl mb-3">No orders yet</h2>
          <p className="text-muted-foreground mb-6">Start shopping to see your orders here</p>
          <Link href="/products" className="inline-block px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg">Shop Now</Link>
        </div>
      ) : (
        <div className="space-y-4">
          {list.map((order: any, i: number) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link href={`/orders/${order.id}`}>
                <div className="bg-card border border-border rounded-xl p-5 hover:border-foreground/30 transition-colors cursor-pointer">
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className="text-sm font-medium">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground mt-0.5">
                        {new Date(order.createdAt).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}
                      </p>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className={`text-xs font-medium px-2.5 py-1 rounded-full capitalize ${STATUS_COLORS[order.status] || "bg-muted text-muted-foreground"}`}>
                        {order.status}
                      </span>
                      <ChevronRight size={16} className="text-muted-foreground" />
                    </div>
                  </div>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="flex -space-x-3">
                      {(order.items ?? []).slice(0, 3).map((item: any, i: number) => (
                        <div key={i} className="w-10 h-10 rounded-lg border-2 border-background bg-muted overflow-hidden">
                          {item.productImage && <img src={item.productImage} alt="" className="w-full h-full object-cover" />}
                        </div>
                      ))}
                      {(order.items?.length ?? 0) > 3 && (
                        <div className="w-10 h-10 rounded-lg border-2 border-background bg-muted flex items-center justify-center text-xs font-medium">
                          +{order.items.length - 3}
                        </div>
                      )}
                    </div>
                    <span className="text-sm text-muted-foreground">{order.items?.length ?? 0} item{(order.items?.length ?? 0) !== 1 ? "s" : ""}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground capitalize">Payment: {order.paymentMethod?.replace("_", " ")}</span>
                    <span className="font-semibold">₹{order.total?.toLocaleString()}</span>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
