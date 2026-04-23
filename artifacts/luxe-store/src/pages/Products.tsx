import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Filter, X, Search, ChevronDown, ChevronUp } from "lucide-react";
import { useListProducts, useListCategories } from "@workspace/api-client-react";
import ProductCard from "@/components/ProductCard";

export default function Products() {
  const [location] = useLocation();
  const urlParams = new URLSearchParams(window.location.search);
  const [search, setSearch] = useState(urlParams.get("search") ?? "");
  const [category, setCategory] = useState(urlParams.get("category") ?? "");
  const [sort, setSort] = useState(urlParams.get("sort") ?? "");
  const [onSale, setOnSale] = useState(urlParams.get("onSale") === "true");
  const [isFeatured, setIsFeatured] = useState(urlParams.get("isFeatured") === "true");
  const [filterOpen, setFilterOpen] = useState(false);
  const [page, setPage] = useState(1);

  const queryObj: Record<string, any> = { page, limit: 12 };
  if (search) queryObj.search = search;
  if (category) queryObj.category = category;
  if (sort) queryObj.sort = sort;
  if (onSale) queryObj.onSale = true;
  if (isFeatured) queryObj.isFeatured = true;

  const { data, isLoading } = useListProducts({ query: queryObj } as any);
  const { data: categories } = useListCategories();

  const products = data?.products ?? [];
  const totalPages = data?.totalPages ?? 1;

  const clearFilters = () => {
    setSearch(""); setCategory(""); setSort(""); setOnSale(false); setIsFeatured(false); setPage(1);
  };

  const hasFilters = !!(search || category || sort || onSale || isFeatured);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold">
            {category ? category.charAt(0).toUpperCase() + category.slice(1) : "All Products"}
          </h1>
          {data && <p className="text-sm text-muted-foreground mt-1">{data.total} products</p>}
        </div>
        <div className="flex items-center gap-3">
          <div className="relative flex-1 sm:flex-none sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" size={15} />
            <input
              value={search}
              onChange={e => { setSearch(e.target.value); setPage(1); }}
              placeholder="Search products..."
              className="w-full pl-9 pr-4 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none focus:ring-2 focus:ring-ring"
            />
          </div>
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className={`flex items-center gap-2 px-4 py-2 text-sm border rounded-lg transition-colors ${filterOpen ? "bg-foreground text-background border-foreground" : "border-border hover:bg-muted"}`}
          >
            <Filter size={14} /> Filters
            {filterOpen ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
          </button>
        </div>
      </div>

      {/* Filters */}
      {filterOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="bg-card border border-border rounded-xl p-6 mb-8"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Category</label>
              <select
                value={category}
                onChange={e => { setCategory(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none"
              >
                <option value="">All Categories</option>
                {(categories ?? []).map((c: any) => (
                  <option key={c.id} value={c.slug}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Sort By</label>
              <select
                value={sort}
                onChange={e => { setSort(e.target.value); setPage(1); }}
                className="w-full px-3 py-2 text-sm bg-background border border-border rounded-lg focus:outline-none"
              >
                <option value="">Default</option>
                <option value="price_asc">Price: Low to High</option>
                <option value="price_desc">Price: High to Low</option>
                <option value="newest">Newest First</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
            <div className="flex items-center gap-4 pt-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={onSale} onChange={e => { setOnSale(e.target.checked); setPage(1); }} className="w-4 h-4" />
                <span className="text-sm">On Sale</span>
              </label>
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="checkbox" checked={isFeatured} onChange={e => { setIsFeatured(e.target.checked); setPage(1); }} className="w-4 h-4" />
                <span className="text-sm">Featured</span>
              </label>
            </div>
            {hasFilters && (
              <div className="flex items-end">
                <button onClick={clearFilters} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
                  <X size={14} /> Clear all
                </button>
              </div>
            )}
          </div>
        </motion.div>
      )}

      {isLoading ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="aspect-[3/4] bg-muted rounded-lg animate-pulse" />
          ))}
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-24">
          <p className="font-serif text-2xl mb-3">No products found</p>
          <p className="text-muted-foreground mb-6">Try adjusting your search or filters</p>
          <button onClick={clearFilters} className="px-6 py-2 bg-foreground text-background rounded text-sm font-medium">
            Clear Filters
          </button>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 sm:gap-6">
            {products.map((product: any) => <ProductCard key={product.id} product={product} />)}
          </div>
          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 mt-10">
              <button
                disabled={page === 1}
                onClick={() => setPage(p => p - 1)}
                className="px-4 py-2 text-sm border border-border rounded hover:bg-muted disabled:opacity-40 transition-colors"
              >
                Previous
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map(p => (
                <button
                  key={p}
                  onClick={() => setPage(p)}
                  className={`w-9 h-9 text-sm rounded transition-colors ${p === page ? "bg-foreground text-background" : "border border-border hover:bg-muted"}`}
                >
                  {p}
                </button>
              ))}
              <button
                disabled={page === totalPages}
                onClick={() => setPage(p => p + 1)}
                className="px-4 py-2 text-sm border border-border rounded hover:bg-muted disabled:opacity-40 transition-colors"
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}
