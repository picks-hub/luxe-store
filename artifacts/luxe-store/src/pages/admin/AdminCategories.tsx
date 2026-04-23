import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Edit2, Trash2, X } from "lucide-react";
import { toast } from "sonner";
import { useListCategories, useAdminCreateCategory, useAdminUpdateCategory, useAdminDeleteCategory } from "@workspace/api-client-react";

interface CatForm { name: string; slug: string; image: string; }
const EMPTY_FORM: CatForm = { name: "", slug: "", image: "" };

function toSlug(s: string) { return s.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""); }

export default function AdminCategories() {
  const [showForm, setShowForm] = useState(false);
  const [editingId, setEditingId] = useState<number | null>(null);
  const [form, setForm] = useState<CatForm>(EMPTY_FORM);
  const [deleteId, setDeleteId] = useState<number | null>(null);

  const { data: categories, isLoading, refetch } = useListCategories();
  const createCategory = useAdminCreateCategory();
  const updateCategory = useAdminUpdateCategory();
  const deleteCategory = useAdminDeleteCategory();

  const openCreate = () => { setForm(EMPTY_FORM); setEditingId(null); setShowForm(true); };
  const openEdit = (c: any) => { setForm({ name: c.name, slug: c.slug, image: c.image ?? "" }); setEditingId(c.id); setShowForm(true); };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: any = { name: form.name, slug: form.slug || toSlug(form.name), image: form.image || null };
    if (editingId) {
      updateCategory.mutate({ id: editingId, ...payload } as any, {
        onSuccess: () => { toast.success("Category updated"); setShowForm(false); refetch(); },
        onError: (err: any) => toast.error(err?.data?.error || "Failed to update"),
      });
    } else {
      createCategory.mutate(payload, {
        onSuccess: () => { toast.success("Category created"); setShowForm(false); refetch(); },
        onError: (err: any) => toast.error(err?.data?.error || "Failed to create"),
      });
    }
  };

  const handleDelete = (id: number) => {
    deleteCategory.mutate({ id } as any, {
      onSuccess: () => { toast.success("Category deleted"); setDeleteId(null); refetch(); },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to delete"),
    });
  };

  const list: any[] = Array.isArray(categories) ? categories : [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="font-serif text-2xl sm:text-3xl font-semibold">Categories</h1>
          <p className="text-sm text-muted-foreground mt-1">{list.length} categories</p>
        </div>
        <button onClick={openCreate} className="flex items-center gap-2 px-4 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors">
          <Plus size={16} /> Add Category
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {isLoading ? (
          Array.from({ length: 5 }).map((_, i) => <div key={i} className="h-24 bg-muted rounded-xl animate-pulse" />)
        ) : list.map((cat: any) => (
          <motion.div key={cat.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="bg-card border border-border rounded-xl p-5 flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-muted overflow-hidden flex-shrink-0">
              {cat.image ? (
                <img src={cat.image} alt={cat.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-xl font-serif font-bold text-muted-foreground">{cat.name[0]}</div>
              )}
            </div>
            <div className="flex-1 min-w-0">
              <p className="font-medium truncate">{cat.name}</p>
              <p className="text-xs text-muted-foreground">{cat.productCount ?? 0} products · /{cat.slug}</p>
            </div>
            <div className="flex items-center gap-1">
              <button onClick={() => openEdit(cat)} className="p-1.5 text-muted-foreground hover:text-foreground transition-colors"><Edit2 size={14} /></button>
              <button onClick={() => setDeleteId(cat.id)} className="p-1.5 text-muted-foreground hover:text-destructive transition-colors"><Trash2 size={14} /></button>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {showForm && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/50" onClick={() => setShowForm(false)} />
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="relative bg-card border border-border rounded-xl w-full max-w-md p-6 z-10">
              <div className="flex items-center justify-between mb-5">
                <h2 className="font-serif text-xl font-semibold">{editingId ? "Edit Category" : "Add Category"}</h2>
                <button onClick={() => setShowForm(false)} className="p-1.5 text-muted-foreground hover:text-foreground"><X size={18} /></button>
              </div>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-medium mb-1.5">Name *</label>
                  <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value, slug: f.slug || toSlug(e.target.value) }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5">Slug</label>
                  <input value={form.slug} onChange={e => setForm(f => ({ ...f, slug: toSlug(e.target.value) }))} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm font-mono focus:outline-none" placeholder="auto-generated from name" />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-1.5">Image URL</label>
                  <input value={form.image} onChange={e => setForm(f => ({ ...f, image: e.target.value }))} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="https://..." />
                </div>
                <div className="flex gap-3 pt-2">
                  <button type="button" onClick={() => setShowForm(false)} className="px-4 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
                  <button type="submit" disabled={createCategory.isPending || updateCategory.isPending} className="flex-1 py-2.5 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50">
                    {createCategory.isPending || updateCategory.isPending ? "Saving..." : editingId ? "Update" : "Create"}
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
              <h3 className="font-serif text-lg font-semibold mb-2">Delete Category</h3>
              <p className="text-sm text-muted-foreground mb-6">This category will be deleted. Products in this category may be affected.</p>
              <div className="flex gap-3">
                <button onClick={() => setDeleteId(null)} className="flex-1 py-2.5 border border-border rounded-lg text-sm hover:bg-muted transition-colors">Cancel</button>
                <button onClick={() => handleDelete(deleteId)} disabled={deleteCategory.isPending} className="flex-1 py-2.5 bg-destructive text-destructive-foreground rounded-lg text-sm font-medium hover:bg-destructive/90 transition-colors disabled:opacity-50">
                  {deleteCategory.isPending ? "Deleting..." : "Delete"}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
