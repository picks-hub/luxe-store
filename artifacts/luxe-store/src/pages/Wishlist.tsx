import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Heart, Trash2, ShoppingCart } from "lucide-react";
import { toast } from "sonner";
import { useGetWishlist, useRemoveFromWishlist, useAddToCart } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Wishlist() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const { data: wishlist, isLoading } = useGetWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const addToCart = useAddToCart();

  if (!isAuthenticated) { navigate("/login"); return null; }

  if (isLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" /></div>;

  const items = wishlist ?? [];

  const handleAddToCart = (productId: number) => {
    addToCart.mutate({ data: { productId, quantity: 1 } }, {
      onSuccess: () => toast.success("Added to cart"),
      onError: () => toast.error("Failed to add to cart"),
    });
  };

  const handleRemove = (productId: number) => {
    removeFromWishlist.mutate({ productId } as any, {
      onSuccess: () => toast.success("Removed from wishlist"),
    });
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold">Wishlist</h1>
        <span className="text-sm text-muted-foreground">{items.length} items</span>
      </div>

      {items.length === 0 ? (
        <div className="text-center py-24">
          <Heart size={48} className="mx-auto text-muted-foreground mb-4" />
          <h2 className="font-serif text-2xl mb-3">Your wishlist is empty</h2>
          <p className="text-muted-foreground mb-6">Save items you love to your wishlist</p>
          <Link href="/products" className="inline-block px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg">Discover Products</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {items.map((item: any, i: number) => (
            <motion.div
              key={item.productId}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-card border border-border rounded-xl overflow-hidden group"
            >
              <Link href={`/products/${item.productId}`} className="block relative aspect-[4/3] overflow-hidden bg-muted">
                {item.images?.[0] ? (
                  <img src={item.images[0]} alt={item.productName} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                    <ShoppingCart size={24} />
                  </div>
                )}
                {item.stock === 0 && (
                  <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
                    <span className="text-sm font-medium bg-background/90 px-3 py-1">Out of Stock</span>
                  </div>
                )}
              </Link>
              <div className="p-4">
                <Link href={`/products/${item.productId}`}>
                  <p className="text-sm font-medium hover:underline line-clamp-2 mb-1">{item.productName}</p>
                </Link>
                <div className="flex items-center gap-2 mb-3">
                  {item.salePrice ? (
                    <>
                      <span className="font-semibold text-sm">₹{item.salePrice.toLocaleString()}</span>
                      <span className="text-xs text-muted-foreground line-through">₹{item.price?.toLocaleString()}</span>
                    </>
                  ) : (
                    <span className="font-semibold text-sm">₹{item.price?.toLocaleString()}</span>
                  )}
                </div>
                <div className="flex gap-2">
                  {item.stock > 0 && (
                    <button
                      onClick={() => handleAddToCart(item.productId)}
                      disabled={addToCart.isPending}
                      className="flex-1 flex items-center justify-center gap-2 py-2 bg-foreground text-background text-xs font-medium rounded hover:bg-foreground/90 transition-colors"
                    >
                      <ShoppingCart size={12} /> Add to Cart
                    </button>
                  )}
                  <button
                    onClick={() => handleRemove(item.productId)}
                    className="p-2 border border-border rounded hover:text-destructive hover:border-destructive transition-colors"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}
    </div>
  );
}
