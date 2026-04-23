import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { toast } from "sonner";
import { useLogin } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminLogin() {
  const [, navigate] = useLocation();
  const { login, isAdmin } = useAuth();
  const [form, setForm] = useState({ phone: "", password: "" });
  const loginMutation = useLogin();

  if (isAdmin) { navigate("/admin"); return null; }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    loginMutation.mutate({ data: form }, {
      onSuccess: (data: any) => {
        if (data.user.role !== "admin") {
          toast.error("Admin access required");
          return;
        }
        login(data.token, data.user);
        toast.success("Welcome to Admin Panel");
        navigate("/admin");
      },
      onError: (err: any) => toast.error(err?.data?.error || "Invalid credentials"),
    });
  };

  return (
    <div className="min-h-screen bg-sidebar flex items-center justify-center px-4">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm">
        <div className="text-center mb-8">
          <p className="font-serif text-3xl font-semibold text-sidebar-foreground mb-1">LUXE</p>
          <p className="text-sm text-sidebar-foreground/50 tracking-widest uppercase">Admin Panel</p>
        </div>
        <div className="bg-sidebar-accent/50 border border-sidebar-border rounded-xl p-8">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2 text-sidebar-foreground/70">Phone</label>
              <input type="tel" value={form.phone} onChange={e => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="Admin phone number" required className="w-full px-4 py-3 bg-sidebar text-sidebar-foreground border border-sidebar-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sidebar-ring placeholder-sidebar-foreground/30" />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2 text-sidebar-foreground/70">Password</label>
              <input type="password" value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))} placeholder="Password" required className="w-full px-4 py-3 bg-sidebar text-sidebar-foreground border border-sidebar-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-sidebar-ring placeholder-sidebar-foreground/30" />
            </div>
            <button type="submit" disabled={loginMutation.isPending} className="w-full py-3 bg-sidebar-primary text-sidebar-primary-foreground font-medium text-sm uppercase tracking-widest rounded-lg hover:bg-sidebar-primary/90 transition-colors disabled:opacity-50">
              {loginMutation.isPending ? "Signing in..." : "Sign In"}
            </button>
          </form>
          <div className="mt-4 p-3 bg-sidebar/50 rounded-lg text-xs text-sidebar-foreground/40">
            Demo: 9999999999 / secret
          </div>
        </div>
      </motion.div>
    </div>
  );
}
