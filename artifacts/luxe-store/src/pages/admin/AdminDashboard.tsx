import { motion } from "framer-motion";
import { ShoppingBag, Users, Package, TrendingUp, AlertCircle, ArrowUpRight } from "lucide-react";
import { Link } from "wouter";
import { useGetAdminDashboard, useGetLowStockProducts } from "@workspace/api-client-react";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AdminDashboard() {
  const { data: dashboard } = useGetAdminDashboard();
  const { data: lowStock } = useGetLowStockProducts();

  const stats = dashboard?.stats;
  const recentOrders = dashboard?.recentOrders ?? [];

  const statCards = [
    { label: "Total Revenue", value: `₹${(stats?.totalRevenue ?? 0).toLocaleString()}`, icon: TrendingUp },
    { label: "Total Orders", value: stats?.totalOrders ?? 0, icon: ShoppingBag },
    { label: "Total Products", value: stats?.totalProducts ?? 0, icon: Package },
    { label: "Total Users", value: stats?.totalUsers ?? 0, icon: Users },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold">Dashboard</h1>
        <p className="text-sm text-muted-foreground mt-1">Welcome back. Here's what's happening.</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map(({ label, value, icon: Icon }, i) => (
          <motion.div
            key={label}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.1 }}
            className="bg-card border border-border rounded-xl p-5"
          >
            <div className="flex items-center justify-between mb-4">
              <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
              <div className="w-9 h-9 rounded-lg bg-muted flex items-center justify-center">
                <Icon size={16} className="text-muted-foreground" />
              </div>
            </div>
            <p className="font-serif text-2xl font-semibold">{value}</p>
          </motion.div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-lg font-semibold">Recent Orders</h2>
            <Link href="/admin/orders" className="text-xs text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1">
              View all <ArrowUpRight size={12} />
            </Link>
          </div>
          <div className="space-y-3">
            {recentOrders.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">No orders yet</p>
            ) : (
              recentOrders.slice(0, 8).map((order: any) => (
                <Link key={order.id} href="/admin/orders">
                  <div className="flex items-center gap-4 p-3 rounded-lg hover:bg-muted transition-colors cursor-pointer">
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium">Order #{order.id}</p>
                      <p className="text-xs text-muted-foreground truncate">{order.userName} · {order.itemCount} item{order.itemCount !== 1 ? "s" : ""}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-semibold">₹{order.total?.toLocaleString()}</p>
                      <span className={`text-xs px-2 py-0.5 rounded-full capitalize ${STATUS_COLORS[order.status] || "bg-muted text-muted-foreground"}`}>{order.status}</span>
                    </div>
                  </div>
                </Link>
              ))
            )}
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-5">
            <h2 className="font-serif text-lg font-semibold">Low Stock</h2>
            <AlertCircle size={16} className="text-orange-500" />
          </div>
          <div className="space-y-3">
            {(lowStock ?? []).length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">All products well-stocked</p>
            ) : (
              (lowStock ?? []).map((item: any) => (
                <div key={item.id} className="flex items-center gap-3 p-3 rounded-lg bg-orange-50 border border-orange-100">
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium truncate">{item.name}</p>
                    <p className="text-xs text-muted-foreground">SKU: {item.sku}</p>
                  </div>
                  <span className={`text-xs font-bold ${item.stock === 0 ? "text-red-600" : "text-orange-600"}`}>
                    {item.stock === 0 ? "Out" : `${item.stock} left`}
                  </span>
                </div>
              ))
            )}
          </div>
          {(lowStock ?? []).length > 0 && (
            <Link href="/admin/products" className="block text-center text-xs text-muted-foreground hover:text-foreground mt-4 transition-colors">
              Manage inventory →
            </Link>
          )}
        </div>
      </div>

      {stats?.ordersByStatus && (
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-serif text-lg font-semibold mb-4">Order Status Breakdown</h2>
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {Object.entries(stats.ordersByStatus).map(([status, count]: any) => (
              <div key={status} className={`text-center p-3 rounded-lg ${STATUS_COLORS[status] || "bg-muted text-muted-foreground"}`}>
                <p className="text-xl font-bold">{count}</p>
                <p className="text-xs capitalize mt-1">{status}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
