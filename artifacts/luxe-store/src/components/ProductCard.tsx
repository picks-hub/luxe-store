import { motion } from "framer-motion";
import { Heart, ShoppingCart, Star } from "lucide-react";
import { Link } from "wouter";
import { toast } from "sonner";
import { useAddToCart, useAddToWishlist, useRemoveFromWishlist, useGetWishlist } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

interface Product {
  id: number;
  name: string;
  price: number;
  salePrice?: number | null;
  images: string[];
  categoryName: string;
  rating: number;
  reviewCount: number;
  stock: number;
  brand: string;
  isFeatured: boolean;
}

export default function ProductCard({ product }: { product: Product }) {
  const { isAuthenticated } = useAuth();
  const addToCart = useAddToCart();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const { data: wishlist } = useGetWishlist({ query: { enabled: isAuthenticated } });

  const isInWishlist = wishlist?.some((w: any) => w.productId === product.id);
  const discount = product.salePrice ? Math.round((1 - product.salePrice / product.price) * 100) : 0;

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error("Please sign in to add to cart"); return; }
    addToCart.mutate({ data: { productId: product.id, quantity: 1 } }, {
      onSuccess: () => toast.success("Added to cart"),
      onError: () => toast.error("Failed to add to cart"),
    });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    if (!isAuthenticated) { toast.error("Please sign in to use wishlist"); return; }
    if (isInWishlist) {
      removeFromWishlist.mutate({ productId: product.id }, {
        onSuccess: () => toast.success("Removed from wishlist"),
      });
    } else {
      addToWishlist.mutate({ data: { productId: product.id } }, {
        onSuccess: () => toast.success("Added to wishlist"),
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      className="group relative bg-card rounded-lg overflow-hidden border border-border product-card-hover"
    >
      <Link href={`/products/${product.id}`} className="block">
        <div className="relative aspect-[3/4] overflow-hidden bg-muted">
          {product.images[0] ? (
            <img
              src={product.images[0]}
              alt={product.name}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              loading="lazy"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-muted-foreground">
              <ShoppingCart size={32} />
            </div>
          )}
          {discount > 0 && (
            <div className="absolute top-3 left-3 bg-foreground text-background text-xs px-2 py-1 font-medium">
              -{discount}%
            </div>
          )}
          {product.isFeatured && !discount && (
            <div className="absolute top-3 left-3 bg-accent text-accent-foreground text-xs px-2 py-1 font-medium">
              Featured
            </div>
          )}
          <div className="absolute top-3 right-3 flex flex-col gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
            <button
              onClick={handleWishlist}
              className={`p-2 rounded-full shadow-md transition-colors ${isInWishlist ? "bg-foreground text-background" : "bg-background text-foreground hover:bg-foreground hover:text-background"}`}
            >
              <Heart size={14} fill={isInWishlist ? "currentColor" : "none"} />
            </button>
          </div>
          {product.stock === 0 && (
            <div className="absolute inset-0 bg-background/60 flex items-center justify-center">
              <span className="text-sm font-medium text-foreground bg-background/90 px-3 py-1">Out of Stock</span>
            </div>
          )}
        </div>
        <div className="p-4">
          <p className="text-xs text-muted-foreground uppercase tracking-wider mb-1">{product.categoryName}</p>
          <h3 className="text-sm font-medium text-foreground leading-tight line-clamp-2 mb-2">{product.name}</h3>
          {product.rating > 0 && (
            <div className="flex items-center gap-1 mb-2">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={10} className={s <= Math.round(product.rating) ? "text-accent fill-accent" : "text-muted-foreground"} />
                ))}
              </div>
              <span className="text-xs text-muted-foreground">({product.reviewCount})</span>
            </div>
          )}
          <div className="flex items-center gap-2">
            {product.salePrice ? (
              <>
                <span className="font-semibold text-foreground">₹{product.salePrice.toLocaleString()}</span>
                <span className="text-sm text-muted-foreground line-through">₹{product.price.toLocaleString()}</span>
              </>
            ) : (
              <span className="font-semibold text-foreground">₹{product.price.toLocaleString()}</span>
            )}
          </div>
        </div>
      </Link>
      {product.stock > 0 && (
        <div className="px-4 pb-4">
          <button
            onClick={handleAddToCart}
            disabled={addToCart.isPending}
            className="w-full py-2 text-xs font-medium uppercase tracking-widest border border-foreground text-foreground hover:bg-foreground hover:text-background transition-colors rounded disabled:opacity-50"
          >
            {addToCart.isPending ? "Adding..." : "Add to Cart"}
          </button>
        </div>
      )}
    </motion.div>
  );
}
