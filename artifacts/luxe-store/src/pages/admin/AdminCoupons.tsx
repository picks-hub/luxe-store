import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, X, Ticket } from "lucide-react";
import { toast } from "sonner";
import { useAdminListCoupons, useAdminCreateCoupon, useAdminDeleteCoupon } from "@workspace/api-client-react";

interface CouponForm {
  code: string; type: string; value: string;
  minOrderAmount: string; maxUses: string; isActive: boolean;
}
const EMPTY_FORM: CouponForm = { code: "", type: "percentage", value: "", minOrderAmount: "", maxUses: "", isActive: true };

export default function AdminCoupons() {
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<CouponForm>(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data: coupons, isLoading, refetch } = useAdminListCoupons();
  const createCoupon = useAdminCreateCoupon();
  const deleteCoupon = useAdminDeleteCoupon();

  const openCreate = () => { setForm(EMPTY_FORM); setShowForm(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: any = {
      code: form.code.toUpperCase(), type: form.type, value: parseFloat(form.value),
      minOrderAmount: form.minOrderAmount ? parseFloat(form.minOrderAmount) : null,
      maxUses: form.maxUses ? parseInt(form.maxUses) : null,
      isActive: form.isActive,
    };
    createCoupon.mutate(payload, {
      onSuccess: () => { toast.success("Coupon created"); setShowForm(false); refetch(); },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to create"),
    });
  };

  const handleDelete = (id: number) => {
    deleteCoupon.mutate({ id } as any, {
      onSuccess: () => { toast.success("Coupon deleted"); setDeleteId(null); refetch(); },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to delete"),
    });
  };

  const list: any[] = Array.isArray(coupons) ? coupons : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold">Coupons</h1>
          <p className="text-sm text-muted-foreground mt-1">{list.length} coupons</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          <Plus size={16} /> Add Coupon
        </button>
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 3 }).map((_, i) => <div key={i} className="h-32 bg-muted rounded-xl animate-pulse" />)}
        </div>
      ) : list.length === 0 ? (
        <div className="text-center py-24">
          <Ticket size={48} className="mx-auto text-muted-foreground mb-4 opacity-40" />
          <p className="text-muted-foreground">No coupons yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {list.map((coupon: any) => (
            <motion.div key={coupon.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-start justify-between mb-3">
                <div>
                  <p className="font-mono font-bold text-lg tracking-wider">{coupon.code}</p>
                  <p className="text-sm text-muted-foreground mt-0.5">
                    {coupon.type === "percentage" ? `${coupon.value}% off` : `₹${coupon.value} off`}
                  </p>
                </div>
                <span className={`text-xs px-2 py-0.5 rounded-full ${coupon.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                  {coupon.isActive ? "Active" : "Inactive"}
                </span>
              </div>
              <div className="space-y-1.5 text-xs text-muted-foreground mb-4">
                {coupon.minOrderAmount && <p>Min order: ₹{coupon.minOrderAmount.toLocaleString()}</p>}
                <p>{coupon.maxUses ? `${coupon.usedCount ?? 0} / ${coupon.maxUses} uses` : "Unlimited uses"}</p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => setDeleteId(coupon.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors border border-border rounded-lg ml-auto">
                  <Trash2 size={14} />
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50" onClick={() => setShowForm(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-card border border-border rounded-xl w-full max-w-md p-6 z-10">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif text-xl font-semibold">Add Coupon</h2>
                <button onClick={() => setShowForm(false)} className="p-1.5 text-muted-foreground hover:text-foreground"><X size={18} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5">Coupon Code *</label>
                  <input value={form.code} onChange={e => setForm(f => ({ ...f, code: e.target.value.toUpperCase() }))} required placeholder="e.g. SAVE20" className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm font-mono focus:outline-none uppercase" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Type *</label>
                    <select value={form.type} onChange={e => setForm(f => ({ ...f, type: e.target.value }))} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none">
                      <option value="percentage">Percentage</option>
                      <option value="fixed">Fixed Amount</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">{form.type === "percentage" ? "% Discount *" : "₹ Discount *"}</label>
                    <input type="number" value={form.value} onChange={e => setForm(f => ({ ...f, value: e.target.value }))} required min="1" max={form.type === "percentage" ? "100" : undefined} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Min Order (₹)</label>
                    <input type="number" value={form.minOrderAmount} onChange={e => setForm(f => ({ ...f, minOrderAmount: e.target.value }))} placeholder="Optional" className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Max Uses</label>
                    <input type="number" value={form.maxUses} onChange={e => setForm(f => ({ ...f, maxUses: e.target.value }))} placeholder="Unlimited" className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="w-4 h-4" />
                  <span className="text-sm">Active</span>
                </label>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
                  <button type="submit" disabled={createCoupon.isPending} className="flex-1 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50">
                    {createCoupon.isPending ? "Creating..." : "Create Coupon"}
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {deleteId && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50" onClick={() => setDeleteId(null)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-card border border-border rounded-xl p-6 max-w-sm w-full z-10">
              <h3 className="font-serif text-lg font-semibold mb-2">Delete Coupon</h3>
              <p className="text-sm text-muted-foreground mb-6">This coupon will be permanently deleted.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
                <button onClick={() => handleDelete(deleteId)} disabled={deleteCoupon.isPending} className="flex-1 py-2.5 bg-destructive text-destructive-foreground rounded-lg text-sm font-medium hover:bg-destructive/90 transition-colors disabled:opacity-50">
                  {deleteCoupon.isPending ? "Deleting..." : "Delete"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
