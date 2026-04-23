import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useAdminGetSettings, useAdminUpdateSettings } from "@workspace/api-client-react";
import { Settings, ToggleLeft, ToggleRight } from "lucide-react";

export default function AdminSettings() {
  const { data: settings, isLoading } = useAdminGetSettings();
  const updateSettings = useAdminUpdateSettings();

  const [form, setForm] = useState({
    storeName: "Luxe Store", bannerText: "", announcementBar: "", announcementBarEnabled: true,
    heroTitle: "", heroSubtitle: "", flashSaleEnabled: false, megaOffersEnabled: false,
    upiId: "", lowStockThreshold: 10,
  });
  const [initialized, setInitialized] = useState(false);

  useEffect(() => {
    if (settings && !initialized) {
      setForm({
        storeName: (settings as any).storeName ?? "Luxe Store",
        bannerText: (settings as any).bannerText ?? "",
        announcementBar: (settings as any).announcementBar ?? "",
        announcementBarEnabled: (settings as any).announcementBarEnabled ?? true,
        heroTitle: (settings as any).heroTitle ?? "",
        heroSubtitle: (settings as any).heroSubtitle ?? "",
        flashSaleEnabled: (settings as any).flashSaleEnabled ?? false,
        megaOffersEnabled: (settings as any).megaOffersEnabled ?? false,
        upiId: (settings as any).upiId ?? "",
        lowStockThreshold: (settings as any).lowStockThreshold ?? 10,
      });
      setInitialized(true);
    }
  }, [settings, initialized]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    updateSettings.mutate(form as any, {
      onSuccess: () => toast.success("Settings saved successfully"),
      onError: (err: any) => toast.error(err?.data?.error || "Failed to save settings"),
    });
  };

  const Toggle = ({ field }: { field: keyof typeof form }) => (
    <button type="button" onClick={() => setForm(f => ({ ...f, [field]: !f[field] }))} className="flex-shrink-0">
      {form[field] ? (
        <ToggleRight size={28} className="text-green-600" />
      ) : (
        <ToggleLeft size={28} className="text-muted-foreground" />
      )}
    </button>
  );

  if (isLoading) return (
    <div className="space-y-6 animate-pulse max-w-2xl">
      <div className="h-8 bg-muted rounded w-48" />
      <div className="h-64 bg-muted rounded-xl" />
    </div>
  );

  return (
    <div className="space-y-6 max-w-2xl">
      <div>
        <h1 className="font-serif text-2xl sm:text-3xl font-semibold">Store Settings</h1>
        <p className="text-sm text-muted-foreground mt-1">Configure your storefront</p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-serif text-lg font-semibold mb-5">Store Information</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Store Name</label>
              <input value={form.storeName} onChange={e => setForm(f => ({ ...f, storeName: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">UPI ID</label>
              <input value={form.upiId} onChange={e => setForm(f => ({ ...f, upiId: e.target.value }))} placeholder="yourstore@upi" className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm font-mono focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Low Stock Alert Threshold</label>
              <input type="number" value={form.lowStockThreshold} onChange={e => setForm(f => ({ ...f, lowStockThreshold: parseInt(e.target.value) }))} min="1" className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-serif text-lg font-semibold mb-5">Homepage Content</h2>
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Hero Title</label>
              <input value={form.heroTitle} onChange={e => setForm(f => ({ ...f, heroTitle: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="Discover Your Style" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Hero Subtitle</label>
              <input value={form.heroSubtitle} onChange={e => setForm(f => ({ ...f, heroSubtitle: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Banner Text</label>
              <input value={form.bannerText} onChange={e => setForm(f => ({ ...f, bannerText: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="Free shipping on orders above ₹999" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-serif text-lg font-semibold mb-5">Announcement Bar</h2>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium">Show Announcement Bar</p>
                <p className="text-xs text-muted-foreground">Display a banner at the top of the site</p>
              </div>
              <Toggle field="announcementBarEnabled" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Message</label>
              <input value={form.announcementBar} onChange={e => setForm(f => ({ ...f, announcementBar: e.target.value }))} className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none" placeholder="New arrivals every week!" />
            </div>
          </div>
        </div>

        <div className="bg-card border border-border rounded-xl p-6">
          <h2 className="font-serif text-lg font-semibold mb-5">Promotions</h2>
          <div className="space-y-4">
            {[
              { field: "flashSaleEnabled" as const, label: "Flash Sale Mode", desc: "Show flash sale banner and highlight sale items" },
              { field: "megaOffersEnabled" as const, label: "Mega Offers Section", desc: "Show the mega offers section on the homepage" },
            ].map(({ field, label, desc }) => (
              <div key={field} className="flex items-center justify-between p-4 rounded-lg bg-muted/50">
                <div>
                  <p className="text-sm font-medium">{label}</p>
                  <p className="text-xs text-muted-foreground">{desc}</p>
                </div>
                <Toggle field={field} />
              </div>
            ))}
          </div>
        </div>

        <button type="submit" disabled={updateSettings.isPending} className="flex items-center gap-2 px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50">
          <Settings size={16} />
          {updateSettings.isPending ? "Saving..." : "Save Settings"}
        </button>
      </form>
    </div>
  );
}
