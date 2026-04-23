import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { User, Lock, MapPin, Plus, Trash2 } from "lucide-react";
import { toast } from "sonner";
import { useGetMe, useUpdateProfile, useListAddresses, useCreateAddress, useDeleteAddress } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Profile() {
  const { isAuthenticated, updateUser } = useAuth();
  const [, navigate] = useLocation();
  const [tab, setTab] = useState<"profile" | "addresses">("profile");
  const [showAddAddress, setShowAddAddress] = useState(false);
  const [addrForm, setAddrForm] = useState({ name: "", phone: "", addressLine1: "", addressLine2: "", city: "", state: "", pincode: "", isDefault: false });

  if (!isAuthenticated) { navigate("/login"); return null; }

  const { data: profile } = useGetMe();
  const updateProfile = useUpdateProfile();
  const { data: addresses } = useListAddresses();
  const createAddress = useCreateAddress();
  const deleteAddress = useDeleteAddress();

  const [form, setForm] = useState({ name: "", email: "" });
  const [initDone, setInitDone] = useState(false);

  if (profile && !initDone) {
    setForm({ name: profile.name ?? "", email: profile.email ?? "" });
    setInitDone(true);
  }

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateProfile.mutate({ data: form } as any, {
      onSuccess: (data: any) => {
        updateUser(data);
        toast.success("Profile updated successfully");
      },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to update profile"),
    });
  };

  const handleAddAddress = (e: React.FormEvent) => {
    e.preventDefault();
    createAddress.mutate({ data: addrForm } as any, {
      onSuccess: () => {
        toast.success("Address added");
        setShowAddAddress(false);
        setAddrForm({ name: "", phone: "", addressLine1: "", addressLine2: "", city: "", state: "", pincode: "", isDefault: false });
      },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to add address"),
    });
  };

  const handleDeleteAddress = (id: number) => {
    deleteAddress.mutate({ params: { id } } as any, {
      onSuccess: () => toast.success("Address removed"),
    });
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="font-serif text-3xl sm:text-4xl font-semibold mb-8">My Profile</h1>

      <div className="flex gap-4 mb-8 border-b border-border">
        {[
          { id: "profile", label: "Profile", icon: User },
          { id: "addresses", label: "Addresses", icon: MapPin },
        ].map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => setTab(id as any)}
            className={`flex items-center gap-2 pb-3 text-sm font-medium border-b-2 transition-colors -mb-px ${tab === id ? "border-foreground text-foreground" : "border-transparent text-muted-foreground hover:text-foreground"}`}
          >
            <Icon size={14} /> {label}
          </button>
        ))}
      </div>

      {tab === "profile" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
          <div className="bg-card border border-border rounded-xl p-6">
            <h2 className="font-serif text-xl font-semibold mb-6">Personal Information</h2>
            <form onSubmit={handleSave} className="space-y-4">
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider mb-2">Full Name</label>
                <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" />
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider mb-2">Phone Number</label>
                <input value={profile?.phone ?? ""} disabled className="w-full px-4 py-3 bg-muted border border-border rounded-lg text-sm text-muted-foreground cursor-not-allowed" />
                <p className="text-xs text-muted-foreground mt-1">Phone number cannot be changed</p>
              </div>
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider mb-2">Email (optional)</label>
                <input type="email" value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring" placeholder="your@email.com" />
              </div>
              <button type="submit" disabled={updateProfile.isPending} className="px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50">
                {updateProfile.isPending ? "Saving..." : "Save Changes"}
              </button>
            </form>
          </div>
        </motion.div>
      )}

      {tab === "addresses" && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-4">
          {(addresses ?? []).map((addr: any) => (
            <div key={addr.id} className="bg-card border border-border rounded-xl p-5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-sm font-medium">{addr.name}</p>
                    {addr.isDefault && <span className="text-xs bg-foreground text-background px-2 py-0.5 rounded-full">Default</span>}
                  </div>
                  <p className="text-sm text-muted-foreground">{addr.addressLine1}{addr.addressLine2 ? `, ${addr.addressLine2}` : ""}</p>
                  <p className="text-sm text-muted-foreground">{addr.city}, {addr.state} — {addr.pincode}</p>
                  <p className="text-sm text-muted-foreground">{addr.phone}</p>
                </div>
                <button onClick={() => handleDeleteAddress(addr.id)} className="p-2 text-muted-foreground hover:text-destructive transition-colors">
                  <Trash2 size={14} />
                </button>
              </div>
            </div>
          ))}

          {!showAddAddress ? (
            <button onClick={() => setShowAddAddress(true)} className="w-full flex items-center justify-center gap-2 py-4 border-2 border-dashed border-border rounded-xl text-sm font-medium text-muted-foreground hover:text-foreground hover:border-foreground transition-colors">
              <Plus size={16} /> Add New Address
            </button>
          ) : (
            <div className="bg-card border border-border rounded-xl p-6">
              <h3 className="font-medium mb-4">New Address</h3>
              <form onSubmit={handleAddAddress} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-2">Name</label>
                    <input value={addrForm.name} onChange={e => setAddrForm(a => ({ ...a, name: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="Full name" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-2">Phone</label>
                    <input value={addrForm.phone} onChange={e => setAddrForm(a => ({ ...a, phone: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="Phone" />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2">Address Line 1</label>
                  <input value={addrForm.addressLine1} onChange={e => setAddrForm(a => ({ ...a, addressLine1: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="Street, house no." />
                </div>
                <div>
                  <label className="block text-xs font-medium mb-2">Address Line 2</label>
                  <input value={addrForm.addressLine2} onChange={e => setAddrForm(a => ({ ...a, addressLine2: e.target.value }))} className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="Locality (optional)" />
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium mb-2">City</label>
                    <input value={addrForm.city} onChange={e => setAddrForm(a => ({ ...a, city: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-2">State</label>
                    <input value={addrForm.state} onChange={e => setAddrForm(a => ({ ...a, state: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium mb-2">Pincode</label>
                    <input value={addrForm.pincode} onChange={e => setAddrForm(a => ({ ...a, pincode: e.target.value }))} required className="w-full px-3 py-2.5 bg-background border border-border rounded-lg text-sm focus:outline-none" />
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <label className="flex items-center gap-2 cursor-pointer">
                    <input type="checkbox" checked={addrForm.isDefault} onChange={e => setAddrForm(a => ({ ...a, isDefault: e.target.checked }))} className="w-4 h-4" />
                    <span className="text-sm">Set as default</span>
                  </label>
                  <div className="flex gap-2">
                    <button type="button" onClick={() => setShowAddAddress(false)} className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors">Cancel</button>
                    <button type="submit" disabled={createAddress.isPending} className="px-4 py-2 text-sm bg-foreground text-background rounded-lg hover:bg-foreground/90 transition-colors">Save</button>
                  </div>
                </div>
              </form>
            </div>
          )}
        </motion.div>
      )}
    </div>
  );
}
