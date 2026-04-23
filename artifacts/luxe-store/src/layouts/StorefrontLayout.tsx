import React, { useState } from "react";
import { Link, useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, Search, Menu, X, User, Package } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useGetCart, useGetSettings } from "@workspace/api-client-react";

export default function StorefrontLayout({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();
  const { user, logout, isAuthenticated } = useAuth();
  const { data: cart } = useGetCart({ query: { enabled: isAuthenticated } });
  const { data: settings } = useGetSettings();

  const cartCount = cart?.itemCount ?? 0;

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {settings?.announcementBarEnabled && (
        <div className="bg-foreground text-background text-center text-xs py-2 px-4 tracking-widest uppercase">
          {settings.announcementBar || "New arrivals every week — Shop now"}
        </div>
      )}

      <header className="sticky top-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <button className="md:hidden p-2" onClick={() => setMobileOpen(!mobileOpen)}>
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>

            <Link href="/" className="font-serif text-2xl font-semibold tracking-wide text-foreground">
              LUXE
            </Link>

            <nav className="hidden md:flex items-center gap-8">
              <Link href="/products" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase">
                Shop
              </Link>
              <Link href="/products?category=clothing" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase">
                Clothing
              </Link>
              <Link href="/products?category=footwear" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase">
                Footwear
              </Link>
              <Link href="/products?category=accessories" className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors tracking-wider uppercase">
                Accessories
              </Link>
            </nav>

            <div className="flex items-center gap-3">
              <Link href="/products" className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                <Search size={18} />
              </Link>
              {isAuthenticated ? (
                <>
                  <Link href="/wishlist" className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                    <Heart size={18} />
                  </Link>
                  <Link href="/cart" className="relative p-2 text-muted-foreground hover:text-foreground transition-colors">
                    <ShoppingCart size={18} />
                    {cartCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-foreground text-background text-xs rounded-full w-4 h-4 flex items-center justify-center font-medium">
                        {cartCount > 9 ? "9+" : cartCount}
                      </span>
                    )}
                  </Link>
                  <div className="relative group">
                    <button className="p-2 text-muted-foreground hover:text-foreground transition-colors">
                      <User size={18} />
                    </button>
                    <div className="absolute right-0 top-full mt-1 w-44 bg-card border border-border rounded-lg shadow-lg opacity-0 group-hover:opacity-100 invisible group-hover:visible transition-all duration-200 z-50">
                      <div className="p-3 border-b border-border">
                        <p className="text-sm font-medium truncate">{user?.name}</p>
                        <p className="text-xs text-muted-foreground">{user?.phone}</p>
                      </div>
                      <Link href="/orders" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors">
                        <Package size={14} /> Orders
                      </Link>
                      <Link href="/profile" className="flex items-center gap-2 px-3 py-2 text-sm hover:bg-muted transition-colors">
                        <User size={14} /> Profile
                      </Link>
                      <button onClick={logout} className="w-full text-left px-3 py-2 text-sm text-destructive hover:bg-muted transition-colors border-t border-border">
                        Sign out
                      </button>
                    </div>
                  </div>
                </>
              ) : (
                <Link href="/login" className="text-sm font-medium px-4 py-2 bg-foreground text-background rounded hover:bg-foreground/90 transition-colors">
                  Sign in
                </Link>
              )}
            </div>
          </div>
        </div>

        <AnimatePresence>
          {mobileOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: "auto", opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="md:hidden border-t border-border bg-background overflow-hidden"
            >
              <nav className="p-4 space-y-3">
                {[
                  { href: "/products", label: "All Products" },
                  { href: "/products?category=clothing", label: "Clothing" },
                  { href: "/products?category=footwear", label: "Footwear" },
                  { href: "/products?category=accessories", label: "Accessories" },
                  ...(isAuthenticated ? [
                    { href: "/cart", label: "Cart" },
                    { href: "/wishlist", label: "Wishlist" },
                    { href: "/orders", label: "Orders" },
                    { href: "/profile", label: "Profile" },
                  ] : [
                    { href: "/login", label: "Sign in" },
                    { href: "/register", label: "Create account" },
                  ]),
                ].map(item => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className="block text-sm font-medium py-2 text-foreground border-b border-border last:border-0"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      <main className="flex-1">
        <motion.div
          key={location}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          {children}
        </motion.div>
      </main>

      <footer className="bg-foreground text-background mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2 md:col-span-1">
              <p className="font-serif text-xl font-semibold mb-3">LUXE</p>
              <p className="text-sm text-background/60 leading-relaxed">Premium curated fashion and lifestyle products for the discerning individual.</p>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest mb-4 text-background/50">Shop</p>
              <ul className="space-y-2">
                {["Clothing", "Footwear", "Accessories", "Home & Living"].map(cat => (
                  <li key={cat}>
                    <Link href={`/products?category=${cat.toLowerCase().replace(/ & /g, "-")}`} className="text-sm text-background/70 hover:text-background transition-colors">
                      {cat}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest mb-4 text-background/50">Account</p>
              <ul className="space-y-2">
                {[
                  { label: "My Orders", href: "/orders" },
                  { label: "Wishlist", href: "/wishlist" },
                  { label: "Profile", href: "/profile" },
                ].map(item => (
                  <li key={item.href}>
                    <Link href={item.href} className="text-sm text-background/70 hover:text-background transition-colors">
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-widest mb-4 text-background/50">Support</p>
              <ul className="space-y-2">
                {["FAQ", "Shipping Policy", "Return Policy", "Contact Us"].map(item => (
                  <li key={item}>
                    <span className="text-sm text-background/70 cursor-pointer hover:text-background transition-colors">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-background/10 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-background/40">&copy; 2026 Luxe Store. All rights reserved.</p>
            <p className="text-xs text-background/40">Crafted with care for the discerning few</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
