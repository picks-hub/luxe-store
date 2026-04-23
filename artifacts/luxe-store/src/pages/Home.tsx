import { motion } from "framer-motion";
import { Link } from "wouter";
import { ArrowRight, Truck, Shield, RotateCcw } from "lucide-react";
import { useListProducts, useListCategories, useGetSettings } from "@workspace/api-client-react";
import ProductCard from "@/components/ProductCard";

const HERO_IMG = "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1200";

export default function Home() {
  const { data: featuredData } = useListProducts({ query: { isFeatured: true, limit: 4, page: 1 } } as any);
  const { data: newArrivalsData } = useListProducts({ query: { sort: "newest", limit: 8, page: 1 } } as any);
  const { data: categories } = useListCategories();
  const { data: settings } = useGetSettings();

  const featured = featuredData?.products ?? [];
  const newArrivals = newArrivalsData?.products ?? [];

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[85vh] flex items-center overflow-hidden bg-secondary">
        <div className="absolute inset-0">
          <img src={HERO_IMG} alt="Hero" className="w-full h-full object-cover opacity-25" />
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="max-w-xl">
            <p className="text-xs font-medium uppercase tracking-widest text-accent mb-4">New Collection 2026</p>
            <h1 className="font-serif text-5xl sm:text-6xl lg:text-7xl font-semibold leading-tight text-foreground mb-6">
              {settings?.heroTitle || "Discover Your Style"}
            </h1>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              {settings?.heroSubtitle || "Premium curated fashion and lifestyle products"}
            </p>
            <div className="flex flex-wrap gap-4">
              <Link href="/products" className="inline-flex items-center gap-2 px-8 py-3 bg-foreground text-background font-medium text-sm uppercase tracking-widest hover:bg-foreground/90 transition-colors">
                Shop Now <ArrowRight size={16} />
              </Link>
              <Link href="/products?onSale=true" className="inline-flex items-center gap-2 px-8 py-3 border border-foreground text-foreground font-medium text-sm uppercase tracking-widest hover:bg-foreground hover:text-background transition-colors">
                Sale Items
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Flash Sale */}
      {settings?.flashSaleEnabled && (
        <div className="bg-accent text-accent-foreground py-3 text-center">
          <p className="text-sm font-medium">Flash Sale — Extra 20% off. Use code: <strong>LUXE20</strong></p>
        </div>
      )}

      {/* Categories */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="text-center mb-10">
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">Browse by Category</p>
          <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Shop by Style</h2>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
          {(categories ?? []).map((cat: any, i: number) => (
            <motion.div key={cat.id} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}>
              <Link href={`/products?category=${cat.slug}`} className="block group text-center">
                <div className="aspect-square rounded-full overflow-hidden bg-muted mb-3 mx-auto max-w-[100px]">
                  {cat.image ? (
                    <img src={cat.image} alt={cat.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                  ) : (
                    <div className="w-full h-full bg-secondary flex items-center justify-center text-2xl">
                      {cat.name[0]}
                    </div>
                  )}
                </div>
                <p className="text-sm font-medium">{cat.name}</p>
                <p className="text-xs text-muted-foreground">{cat.productCount ?? 0} items</p>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured */}
      {featured.length > 0 && (
        <section className="bg-secondary py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-end justify-between mb-10">
              <div>
                <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">Handpicked</p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold">Featured Products</h2>
              </div>
              <Link href="/products?isFeatured=true" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-muted-foreground transition-colors">
                View all <ArrowRight size={14} />
              </Link>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
              {featured.map((product: any) => <ProductCard key={product.id} product={product} />)}
            </div>
          </div>
        </section>
      )}

      {/* Value Props */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          {[
            { icon: Truck, title: "Free Delivery", desc: "On orders above ₹999" },
            { icon: Shield, title: "Secure Payment", desc: "100% secure transactions" },
            { icon: RotateCcw, title: "Easy Returns", desc: "30-day hassle-free returns" },
          ].map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group">
              <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center mx-auto mb-4 group-hover:bg-foreground group-hover:text-background transition-colors duration-300">
                <Icon size={20} />
              </div>
              <h3 className="font-serif text-lg font-medium mb-1">{title}</h3>
              <p className="text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* New Arrivals */}
      {newArrivals.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
          <div className="flex items-end justify-between mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">Just In</p>
              <h2 className="font-serif text-3xl sm:text-4xl font-semibold">New Arrivals</h2>
            </div>
            <Link href="/products" className="hidden md:flex items-center gap-2 text-sm font-medium hover:text-muted-foreground transition-colors">
              See all <ArrowRight size={14} />
            </Link>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {newArrivals.map((product: any) => <ProductCard key={product.id} product={product} />)}
          </div>
        </section>
      )}

      {/* Mega Offers */}
      {settings?.megaOffersEnabled && (
        <section className="bg-foreground text-background py-16 text-center">
          <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} className="max-w-2xl mx-auto px-4">
            <p className="text-xs font-medium uppercase tracking-widest text-background/50 mb-3">Limited Time</p>
            <h2 className="font-serif text-4xl sm:text-5xl font-semibold mb-4">Mega Offers</h2>
            <p className="text-background/70 mb-6">Exclusive deals on curated premium selections.</p>
            <div className="flex flex-wrap justify-center gap-3 mb-8">
              {["WELCOME10 — 10% off", "FLAT200 — ₹200 off", "LUXE20 — 20% off"].map(o => (
                <span key={o} className="px-4 py-2 border border-background/20 text-sm font-mono">{o}</span>
              ))}
            </div>
            <Link href="/products" className="inline-flex items-center gap-2 px-8 py-3 bg-background text-foreground font-medium text-sm uppercase tracking-widest hover:bg-background/90 transition-colors">
              Explore Offers <ArrowRight size={16} />
            </Link>
          </motion.div>
        </section>
      )}
    </div>
  );
}
