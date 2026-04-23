import { useState } from "react";
import { motion } from "framer-motion";
import { Search, ChevronDown } from "lucide-react";
import { toast } from "sonner";
import { useAdminListOrders, useAdminUpdateOrderStatus } from "@workspace/api-client-react";

const STATUS_COLORS: Record<string, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-indigo-100 text-indigo-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

const ALL_STATUSES = ["pending", "processing", "shipped", "delivered", "cancelled"];

export default function AdminOrders() {
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [page, setPage] = useState(1);

  const { data, isLoading, refetch } = useAdminListOrders({ query: { search: search || undefined, status: status || undefined, page, limit: 20 } } as any);
  const updateStatus = useAdminUpdateOrderStatus();

  const orders = (data as any)?.orders ?? data ?? [];
  const totalPages = (data as any)?.totalPages ?? 1;

  const handleStatusChange = (orderId: number, newStatus: string) => {
    updateStatus.mutate({ id: orderId, status: newStatus } as any, {
      onSuccess: () => { toast.success("Order status updated"); refetch(); },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to update"),
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold">Orders</h1>
      </div>

      <div className="flex flex-col sm:flex-row gap-3">
        <div className="relative flex-1 max-w-xs">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
          <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search orders..." className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-lg focus:outline-none" />
        </div>
        <select value={status} onChange={e => { setStatus(e.target.value); setPage(1); }} className="px-3 py-2 text-sm bg-card border border-border rounded-lg focus:outline-none">
          <option value="">All statuses</option>
          {ALL_STATUSES.map(s => <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
        </select>
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Order</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Customer</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Total</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Payment</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-b border-border animate-pulse">
                    {Array.from({ length: 6 }).map((_, j) => (
                      <td key={j} className="px-4 py-3"><div className="h-4 bg-muted rounded w-24" /></td>
                    ))}
                  </tr>
                ))
              ) : (Array.isArray(orders) ? orders : []).length === 0 ? (
                <tr><td colSpan={6} className="text-center py-12 text-muted-foreground">No orders found</td></tr>
              ) : (Array.isArray(orders) ? orders : []).map((order: any) => (
                <motion.tr key={order.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <p className="font-medium">#{order.id}</p>
                    <p className="text-xs text-muted-foreground">{new Date(order.createdAt).toLocaleDateString("en-IN")}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium">{order.userName}</p>
                    <p className="text-xs text-muted-foreground">{order.userPhone}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-semibold">₹{order.total?.toLocaleString()}</p>
                    <p className="text-xs text-muted-foreground">{order.itemCount} item{order.itemCount !== 1 ? "s" : ""}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="capitalize text-xs">{order.paymentMethod?.replace("_", " ")}</p>
                    <span className={`text-xs ${order.paymentStatus === "paid" ? "text-green-600" : "text-orange-500"} font-medium capitalize`}>{order.paymentStatus}</span>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium px-2 py-1 rounded-full capitalize ${STATUS_COLORS[order.status] || "bg-muted text-muted-foreground"}`}>{order.status}</span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="relative">
                      <select
                        value={order.status}
                        onChange={e => handleStatusChange(order.id, e.target.value)}
                        className="text-xs bg-muted border border-border rounded px-2 py-1.5 cursor-pointer focus:outline-none appearance-none pr-6"
                      >
                        {ALL_STATUSES.map(s => <option key={s} value={s} className="capitalize">{s.charAt(0).toUpperCase() + s.slice(1)}</option>)}
                      </select>
                      <ChevronDown size={10} className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-muted-foreground" />
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
        {totalPages > 1 && (
          <div className="flex items-center justify-center gap-2 p-4 border-t border-border">
            <button disabled={page === 1} onClick={() => setPage(p => p - 1)} className="px-3 py-1.5 text-xs border border-border rounded hover:bg-muted disabled:opacity-40 transition-colors">Prev</button>
            <span className="text-xs text-muted-foreground">{page} / {totalPages}</span>
            <button disabled={page === totalPages} onClick={() => setPage(p => p + 1)} className="px-3 py-1.5 text-xs border border-border rounded hover:bg-muted disabled:opacity-40 transition-colors">Next</button>
          </div>
        )}
      </div>
    </div>
  );
}
