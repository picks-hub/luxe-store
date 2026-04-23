import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, X, Search, Package } from "lucide-react";
import { toast } from "sonner";
import { useAdminListProducts, useListCategories, useAdminCreateProduct, useAdminUpdateProduct, useAdminDeleteProduct } from "@workspace/api-client-react";

interface ProductForm {
  name: string; description: string; price: string; salePrice: string;
  categoryId: string; stock: string; sku: string; brand: string;
  images: string; tags: string; isActive: boolean; isFeatured: boolean;
}

const EMPTY_FORM: ProductForm = { name: "", description: "", price: "", salePrice: "", categoryId: "", stock: "", sku: "", brand: "", images: "", tags: "", isActive: true, isFeatured: false };

export default function AdminProducts() {
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState<ProductForm>(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data, isLoading, refetch } = useAdminListProducts({ query: { search: search || undefined, page, limit: 15 } } as any);
  const { data: categories } = useListCategories();
  const createProduct = useAdminCreateProduct();
  const updateProduct = useAdminUpdateProduct();
  const deleteProduct = useAdminDeleteProduct();

  const products = (data as any)?.products ?? data ?? [];
  const totalPages = (data as any)?.totalPages ?? 1;

  const openCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true); };
  const openEdit = (p: any) => {
    setForm({
      name: p.name, description: p.description ?? "", price: String(p.price), salePrice: p.salePrice ? String(p.salePrice) : "",
      categoryId: String(p.categoryId), stock: String(p.stock), sku: p.sku ?? "", brand: p.brand ?? "",
      images: (p.images ?? []).join("\n"), tags: (p.tags ?? []).join(", "), isActive: p.isActive, isFeatured: p.isFeatured,
    });
    setEditingId(p.id);
    setShowForm(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: any = {
      name: form.name, description: form.description,
      price: parseFloat(form.price), salePrice: form.salePrice ? parseFloat(form.salePrice) : null,
      categoryId: parseInt(form.categoryId), stock: parseInt(form.stock), sku: form.sku, brand: form.brand,
      images: form.images.split("\n").map(s => s.trim()).filter(Boolean),
      tags: form.tags.split(",").map(s => s.trim()).filter(Boolean),
      isActive: form.isActive, isFeatured: form.isFeatured,
    };

    if (editingId) {
      updateProduct.mutate({ id: editingId, ...payload } as any, {
        onSuccess: () => { toast.success("Product updated"); setShowForm(false); refetch(); },
        onError: (err: any) => toast.error(err?.data?.error || "Failed to update"),
      });
    } else {
      createProduct.mutate(payload, {
        onSuccess: () => { toast.success("Product created"); setShowForm(false); refetch(); },
        onError: (err: any) => toast.error(err?.data?.error || "Failed to create"),
      });
    }
  };

  const handleDelete = (id: number) => {
    deleteProduct.mutate({ id } as any, {
      onSuccess: () => { toast.success("Product deleted"); setDeleteId(null); refetch(); },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to delete"),
    });
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold">Products</h1>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          <Plus size={16} /> Add Product
        </button>
      </div>

      <div className="relative max-w-xs">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={14} />
        <input value={search} onChange={e => { setSearch(e.target.value); setPage(1); }} placeholder="Search products..." className="w-full pl-9 pr-4 py-2 text-sm bg-card border border-border rounded-lg focus:outline-none" />
      </div>

      <div className="bg-card border border-border rounded-xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/50">
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Product</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Price</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Stock</th>
                <th className="text-left text-xs font-medium uppercase tracking-wider px-4 py-3 text-muted-foreground">Status</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody>
              {isLoading ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-border animate-pulse">
                    <td className="px-4 py-3"><div className="h-4 bg-muted rounded w-48" /></td>
                    <td className="px-4 py-3"><div className="h-4 bg-muted rounded w-20" /></td>
                    <td className="px-4 py-3"><div className="h-4 bg-muted rounded w-16" /></td>
                    <td className="px-4 py-3"><div className="h-4 bg-muted rounded w-16" /></td>
                    <td className="px-4 py-3" />
                  </tr>
                ))
              ) : (Array.isArray(products) ? products : []).length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-12 text-muted-foreground">
                    <Package size={32} className="mx-auto mb-3 opacity-40" />
                    No products found
                  </td>
                </tr>
              ) : (Array.isArray(products) ? products : []).map((p: any) => (
                <motion.tr key={p.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="border-b border-border last:border-0 hover:bg-muted/30 transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-lg overflow-hidden bg-muted flex-shrink-0">
                        {p.images?.[0] && <img src={p.images[0]} alt="" className="w-full h-full object-cover" />}
                      </div>
                      <div>
                        <p className="font-medium text-sm line-clamp-1">{p.name}</p>
                        <p className="text-xs text-muted-foreground">{p.categoryName} · {p.brand}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-medium">₹{(p.salePrice ?? p.price).toLocaleString()}</p>
                    {p.salePrice && <p className="text-xs text-muted-foreground line-through">₹{p.price.toLocaleString()}</p>}
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-xs font-medium ${p.stock === 0 ? "text-red-600" : p.stock < 10 ? "text-orange-500" : "text-green-600"}`}>
                      {p.stock === 0 ? "Out of stock" : `${p.stock} units`}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <span className={`text-xs px-2 py-0.5 rounded-full ${p.isActive ? "bg-green-100 text-green-700" : "bg-red-100 text-red-700"}`}>
                        {p.isActive ? "Active" : "Inactive"}
                      </span>
                      {p.isFeatured && <span className="text-xs px-2 py-0.5 rounded-full bg-yellow-100 text-yellow-700">Featured</span>}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2 justify-end">
                      <button onClick={() => openEdit(p)} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"><Edit2 size={14} /></button>
                      <button onClick={() => setDeleteId(p.id)} className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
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

      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-10 overflow-y-auto">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50" onClick={() => setShowForm(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-card border border-border rounded-xl w-full max-w-2xl z-10 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-serif text-xl font-semibold">{editingId ? "Edit Product" : "Add Product"}</h2>
                <button onClick={() => setShowForm(false)} className="p-1.5 text-muted-foreground hover:text-foreground"><X size={18} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="col-span-2">
                    <label className="block text-xs font-medium mb-1.5">Name *</label>
                    <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium mb-1.5">Description</label>
                    <textarea value={form.description} onChange={e => setForm(f => ({ ...f, description: e.target.value }))} rows={3} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none resize-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Price (₹) *</label>
                    <input type="number" value={form.price} onChange={e => setForm(f => ({ ...f, price: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Sale Price (₹)</label>
                    <input type="number" value={form.salePrice} onChange={e => setForm(f => ({ ...f, salePrice: e.target.value }))} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Category *</label>
                    <select value={form.categoryId} onChange={e => setForm(f => ({ ...f, categoryId: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none">
                      <option value="">Select category</option>
                      {(categories ?? []).map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Stock *</label>
                    <input type="number" value={form.stock} onChange={e => setForm(f => ({ ...f, stock: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">SKU</label>
                    <input value={form.sku} onChange={e => setForm(f => ({ ...f, sku: e.target.value }))} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-1.5">Brand</label>
                    <input value={form.brand} onChange={e => setForm(f => ({ ...f, brand: e.target.value }))} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium mb-1.5">Image URLs (one per line)</label>
                    <textarea value={form.images} onChange={e => setForm(f => ({ ...f, images: e.target.value }))} rows={3} placeholder="https://example.com/image.jpg" className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none resize-none font-mono" />
                  </div>
                  <div className="col-span-2">
                    <label className="block text-xs font-medium mb-1.5">Tags (comma separated)</label>
                    <input value={form.tags} onChange={e => setForm(f => ({ ...f, tags: e.target.value }))} placeholder="tag1, tag2, tag3" className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div className="col-span-2 flex gap-6">
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.isActive} onChange={e => setForm(f => ({ ...f, isActive: e.target.checked }))} className="w-4 h-4" />
                      <span className="text-sm">Active</span>
                    </label>
                    <label className="flex items-center gap-2 cursor-pointer">
                      <input type="checkbox" checked={form.isFeatured} onChange={e => setForm(f => ({ ...f, isFeatured: e.target.checked }))} className="w-4 h-4" />
                      <span className="text-sm">Featured</span>
                    </label>
                  </div>
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
                  <button type="submit" disabled={createProduct.isPending || updateProduct.isPending} className="flex-1 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50">
                    {createProduct.isPending || updateProduct.isPending ? "Saving..." : editingId ? "Update Product" : "Create Product"}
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
              <h3 className="font-serif text-lg font-semibold mb-2">Delete Product</h3>
              <p className="text-sm text-muted-foreground mb-6">This action cannot be undone.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
                <button onClick={() => handleDelete(deleteId)} disabled={deleteProduct.isPending} className="flex-1 py-2.5 bg-destructive text-destructive-foreground rounded-lg text-sm font-medium hover:bg-destructive/90 transition-colors disabled:opacity-50">
                  {deleteProduct.isPending ? "Deleting..." : "Delete"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
