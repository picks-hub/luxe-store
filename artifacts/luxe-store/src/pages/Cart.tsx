import { Link, useLocation } from "wouter";
import { motion } from "framer-motion";
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";
import { toast } from "sonner";
import { useGetCart, useUpdateCartItem, useRemoveFromCart, useClearCart } from "@workspace/api-client-react";
import { useAuth } from "@/contexts/AuthContext";

export default function Cart() {
  const { isAuthenticated } = useAuth();
  const [, navigate] = useLocation();
  const { data: cart, isLoading } = useGetCart();
  const updateItem = useUpdateCartItem();
  const removeItem = useRemoveFromCart();
  const clearCart = useClearCart();

  if (!isAuthenticated) {
    return (
      <div className="text-center py-24 px-4">
        <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4" />
        <h2 className="font-serif text-2xl mb-3">Your cart is empty</h2>
        <p className="text-muted-foreground mb-6">Sign in to view your cart</p>
        <Link href="/login" className="inline-block px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg">Sign In</Link>
      </div>
    );
  }

  if (isLoading) return <div className="flex items-center justify-center min-h-[60vh]"><div className="w-8 h-8 border-2 border-foreground border-t-transparent rounded-full animate-spin" /></div>;

  const items = cart?.items ?? [];

  if (items.length === 0) return (
    <div className="text-center py-24 px-4">
      <ShoppingBag size={48} className="mx-auto text-muted-foreground mb-4" />
      <h2 className="font-serif text-2xl mb-3">Your cart is empty</h2>
      <p className="text-muted-foreground mb-6">Discover our premium collection</p>
      <Link href="/products" className="inline-block px-6 py-3 bg-foreground text-background text-sm font-medium rounded-lg">Shop Now</Link>
    </div>
  );

  const handleQty = (itemId: number, qty: number) => {
    if (qty < 1) return;
    updateItem.mutate({ params: { itemId } as any, data: { quantity: qty } } as any, {
      onError: () => toast.error("Failed to update quantity"),
    });
  };

  const handleRemove = (itemId: number) => {
    removeItem.mutate({ params: { itemId } as any } as any, {
      onSuccess: () => toast.success("Item removed from cart"),
    });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <h1 className="font-serif text-3xl sm:text-4xl font-semibold">Shopping Cart</h1>
        <span className="text-sm text-muted-foreground">{cart?.itemCount} items</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-4">
          {items.map((item: any) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="flex gap-4 bg-card border border-border rounded-xl p-4"
            >
              <Link href={`/products/${item.productId}`} className="flex-shrink-0">
                <div className="w-24 h-24 rounded-lg overflow-hidden bg-muted">
                  {item.images?.[0] && <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />}
                </div>
              </Link>
              <div className="flex-1 min-w-0">
                <Link href={`/products/${item.productId}`} className="font-medium text-sm hover:underline line-clamp-2">{item.name}</Link>
                <p className="text-xs text-muted-foreground mt-1">{item.brand}</p>
                <div className="flex items-center justify-between mt-3">
                  <div className="flex items-center border border-border rounded-lg overflow-hidden">
                    <button onClick={() => handleQty(item.id, item.quantity - 1)} className="p-1.5 hover:bg-muted transition-colors">
                      <Minus size={12} />
                    </button>
                    <span className="px-3 text-sm font-medium">{item.quantity}</span>
                    <button onClick={() => handleQty(item.id, item.quantity + 1)} className="p-1.5 hover:bg-muted transition-colors">
                      <Plus size={12} />
                    </button>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="text-right">
                      <p className="font-semibold text-sm">₹{((item.salePrice ?? item.price) * item.quantity).toLocaleString()}</p>
                      {item.salePrice && <p className="text-xs text-muted-foreground line-through">₹{(item.price * item.quantity).toLocaleString()}</p>}
                    </div>
                    <button onClick={() => handleRemove(item.id)} className="p-1.5 text-muted-foreground hover:text-destructive transition-colors">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}

          <div className="flex justify-end pt-2">
            <button
              onClick={() => clearCart.mutate(undefined as any, { onSuccess: () => toast.success("Cart cleared") })}
              className="text-sm text-muted-foreground hover:text-destructive transition-colors flex items-center gap-1"
            >
              <Trash2 size={14} /> Clear cart
            </button>
          </div>
        </div>

        {/* Summary */}
        <div>
          <div className="bg-card border border-border rounded-xl p-6 sticky top-20">
            <h2 className="font-serif text-xl font-semibold mb-4">Order Summary</h2>
            <div className="space-y-3 mb-4">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Subtotal</span>
                <span>₹{cart?.subtotal?.toLocaleString()}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Shipping</span>
                <span className={cart?.subtotal >= 999 ? "text-green-600" : ""}>{cart?.subtotal >= 999 ? "Free" : "₹99"}</span>
              </div>
              {cart?.subtotal < 999 && (
                <p className="text-xs text-muted-foreground">Add ₹{(999 - cart.subtotal).toLocaleString()} more for free shipping</p>
              )}
            </div>
            <div className="border-t border-border pt-3 mb-6">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>₹{(cart?.subtotal + (cart?.subtotal >= 999 ? 0 : 99)).toLocaleString()}</span>
              </div>
            </div>
            <button
              onClick={() => navigate("/checkout")}
              className="w-full flex items-center justify-center gap-2 py-3 bg-foreground text-background font-medium text-sm uppercase tracking-widest rounded-lg hover:bg-foreground/90 transition-colors"
            >
              Proceed to Checkout <ArrowRight size={16} />
            </button>
            <Link href="/products" className="block text-center text-sm text-muted-foreground hover:text-foreground mt-3 transition-colors">
              Continue Shopping
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
