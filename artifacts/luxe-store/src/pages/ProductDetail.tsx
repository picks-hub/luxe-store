import { useState } from "react";
import { useRoute, Link } from "wouter";
import { motion } from "framer-motion";
import { Star, ShoppingCart, Heart, ChevronLeft, Package, Minus, Plus } from "lucide-react";
import { toast } from "sonner";
import { useGetProduct, useAddToCart, useAddToWishlist, useRemoveFromWishlist, useGetWishlist, useGetProductReviews, useCreateReview } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

export default function ProductDetail() {
  const [, params] = useRoute("/products/:id");
  const id = params?.id ? parseInt(params.id) : 0;
  const { isAuthenticated } = useAuth();
  const [selectedImage, setSelectedImage] = useState(0);
  const [qty, setQty] = useState(1);
  const [reviewForm, setReviewForm] = useState({ rating: 5, comment: "" });
  const [showReviewForm, setShowReviewForm] = useState(false);

  const { data: product, isLoading } = useGetProduct({ params: { id } } as any);
  const { data: reviews } = useGetProductReviews({ params: { id } } as any);
  const { data: wishlist } = useGetWishlist({ query: { enabled: isAuthenticated } });
  const addToCart = useAddToCart();
  const addToWishlist = useAddToWishlist();
  const removeFromWishlist = useRemoveFromWishlist();
  const createReview = useCreateReview();

  if (isLoading) return (
    <div className="max-w-6xl mx-auto px-4 py-16 animate-pulse">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="aspect-square bg-muted rounded-xl" />
        <div className="space-y-4">
          <div className="h-8 bg-muted rounded w-3/4" />
          <div className="h-4 bg-muted rounded w-1/2" />
          <div className="h-10 bg-muted rounded w-1/3" />
        </div>
      </div>
    </div>
  );

  if (!product) return (
    <div className="text-center py-24">
      <p className="font-serif text-2xl mb-4">Product not found</p>
      <Link href="/products" className="text-sm font-medium underline">Back to products</Link>
    </div>
  );

  const isInWishlist = wishlist?.some((w: any) => w.productId === product.id);
  const discount = product.salePrice ? Math.round((1 - product.salePrice / product.price) * 100) : 0;

  const handleAddToCart = () => {
    if (!isAuthenticated) { toast.error("Please sign in first"); return; }
    addToCart.mutate({ data: { productId: product.id, quantity: qty } }, {
      onSuccess: () => toast.success(`${product.name} added to cart`),
      onError: () => toast.error("Failed to add to cart"),
    });
  };

  const handleWishlist = () => {
    if (!isAuthenticated) { toast.error("Please sign in first"); return; }
    if (isInWishlist) {
      removeFromWishlist.mutate({ productId: product.id }, { onSuccess: () => toast.success("Removed from wishlist") });
    } else {
      addToWishlist.mutate({ data: { productId: product.id } }, { onSuccess: () => toast.success("Added to wishlist") });
    }
  };

  const handleReview = (e: React.FormEvent) => {
    e.preventDefault();
    createReview.mutate({ params: { id } as any, data: reviewForm } as any, {
      onSuccess: () => { toast.success("Review submitted!"); setShowReviewForm(false); setReviewForm({ rating: 5, comment: "" }); },
      onError: (err: any) => toast.error(err?.data?.error || "Failed to submit review"),
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <Link href="/products" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8">
        <ChevronLeft size={16} /> Back to Products
      </Link>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {/* Images */}
        <div>
          <div className="aspect-square rounded-xl overflow-hidden bg-muted mb-4">
            {product.images[selectedImage] ? (
              <img src={product.images[selectedImage]} alt={product.name} className="w-full h-full object-cover" />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">
                <Package size={48} />
              </div>
            )}
          </div>
          {product.images.length > 1 && (
            <div className="flex gap-3">
              {product.images.map((img: string, i: number) => (
                <button
                  key={i}
                  onClick={() => setSelectedImage(i)}
                  className={`w-20 h-20 rounded-lg overflow-hidden border-2 transition-colors ${i === selectedImage ? "border-foreground" : "border-border"}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Info */}
        <div>
          <p className="text-xs font-medium uppercase tracking-widest text-muted-foreground mb-2">{product.categoryName}</p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold mb-2">{product.name}</h1>
          <p className="text-sm text-muted-foreground mb-4">{product.brand}</p>

          {product.rating > 0 && (
            <div className="flex items-center gap-2 mb-4">
              <div className="flex">
                {[1,2,3,4,5].map(s => (
                  <Star key={s} size={14} className={s <= Math.round(product.rating) ? "text-accent fill-accent" : "text-muted-foreground"} />
                ))}
              </div>
              <span className="text-sm text-muted-foreground">{product.rating.toFixed(1)} ({product.reviewCount} reviews)</span>
            </div>
          )}

          <div className="flex items-end gap-3 mb-6">
            <span className="font-serif text-3xl font-semibold">₹{(product.salePrice ?? product.price).toLocaleString()}</span>
            {product.salePrice && (
              <>
                <span className="text-lg text-muted-foreground line-through">₹{product.price.toLocaleString()}</span>
                <span className="text-sm font-medium text-green-600">Save {discount}%</span>
              </>
            )}
          </div>

          {product.stock < 10 && product.stock > 0 && (
            <p className="text-sm text-orange-500 mb-4 font-medium">Only {product.stock} left in stock!</p>
          )}
          {product.stock === 0 && (
            <p className="text-sm text-destructive mb-4 font-medium">Out of Stock</p>
          )}

          <p className="text-sm text-muted-foreground leading-relaxed mb-6">{product.description}</p>

          {product.tags?.length > 0 && (
            <div className="flex flex-wrap gap-2 mb-6">
              {product.tags.map((tag: string) => (
                <span key={tag} className="px-3 py-1 bg-muted rounded-full text-xs text-muted-foreground">{tag}</span>
              ))}
            </div>
          )}

          {product.stock > 0 && (
            <>
              <div className="flex items-center gap-3 mb-6">
                <span className="text-xs font-medium uppercase tracking-wider">Quantity</span>
                <div className="flex items-center border border-border rounded-lg overflow-hidden">
                  <button onClick={() => setQty(q => Math.max(1, q - 1))} className="p-2 hover:bg-muted transition-colors">
                    <Minus size={14} />
                  </button>
                  <span className="px-4 py-2 text-sm font-medium min-w-[40px] text-center">{qty}</span>
                  <button onClick={() => setQty(q => Math.min(product.stock, q + 1))} className="p-2 hover:bg-muted transition-colors">
                    <Plus size={14} />
                  </button>
                </div>
              </div>
              <div className="flex gap-3 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={addToCart.isPending}
                  className="flex-1 flex items-center justify-center gap-2 py-3 bg-foreground text-background font-medium text-sm uppercase tracking-widest hover:bg-foreground/90 transition-colors disabled:opacity-50 rounded-lg"
                >
                  <ShoppingCart size={16} />
                  {addToCart.isPending ? "Adding..." : "Add to Cart"}
                </button>
                <button
                  onClick={handleWishlist}
                  className={`p-3 border rounded-lg transition-colors ${isInWishlist ? "bg-foreground text-background border-foreground" : "border-border hover:bg-muted"}`}
                >
                  <Heart size={16} fill={isInWishlist ? "currentColor" : "none"} />
                </button>
              </div>
            </>
          )}

          <div className="border-t border-border pt-4 space-y-2">
            {[
              "Free delivery on orders above ₹999",
              "Easy 30-day returns",
              "100% authentic products",
            ].map(item => (
              <p key={item} className="text-xs text-muted-foreground">✓ {item}</p>
            ))}
          </div>
        </div>
      </div>

      {/* Reviews */}
      <div className="mt-16">
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl font-semibold">Customer Reviews</h2>
          {isAuthenticated && (
            <button onClick={() => setShowReviewForm(!showReviewForm)} className="px-4 py-2 text-sm border border-border rounded-lg hover:bg-muted transition-colors">
              Write a Review
            </button>
          )}
        </div>

        {showReviewForm && (
          <motion.form initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: "auto" }} onSubmit={handleReview} className="bg-card border border-border rounded-xl p-6 mb-8 space-y-4">
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Rating</label>
              <div className="flex gap-2">
                {[1,2,3,4,5].map(s => (
                  <button key={s} type="button" onClick={() => setReviewForm(f => ({ ...f, rating: s }))} className="text-2xl">
                    <Star size={24} className={s <= reviewForm.rating ? "text-accent fill-accent" : "text-muted-foreground"} />
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider mb-2">Review</label>
              <textarea
                value={reviewForm.comment}
                onChange={e => setReviewForm(f => ({ ...f, comment: e.target.value }))}
                rows={3}
                placeholder="Share your experience..."
                className="w-full px-4 py-3 bg-background border border-border rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-ring resize-none"
              />
            </div>
            <button type="submit" disabled={createReview.isPending} className="px-6 py-2 bg-foreground text-background text-sm font-medium rounded-lg hover:bg-foreground/90 transition-colors disabled:opacity-50">
              {createReview.isPending ? "Submitting..." : "Submit Review"}
            </button>
          </motion.form>
        )}

        {(reviews ?? []).length === 0 ? (
          <p className="text-muted-foreground text-sm">No reviews yet. Be the first to review this product!</p>
        ) : (
          <div className="space-y-6">
            {reviews.map((review: any) => (
              <div key={review.id} className="border-b border-border pb-6 last:border-0">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center text-sm font-medium">
                    {review.userName?.[0]}
                  </div>
                  <div>
                    <p className="text-sm font-medium">{review.userName}</p>
                    <div className="flex">
                      {[1,2,3,4,5].map(s => (
                        <Star key={s} size={10} className={s <= review.rating ? "text-accent fill-accent" : "text-muted-foreground"} />
                      ))}
                    </div>
                  </div>
                  <span className="ml-auto text-xs text-muted-foreground">
                    {new Date(review.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-muted-foreground ml-11">{review.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
