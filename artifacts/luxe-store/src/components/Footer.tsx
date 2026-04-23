import { Link } from "wouter";

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          <div>
            <h3 className="font-serif text-2xl font-bold mb-6">LUXE</h3>
            <p className="text-primary-foreground/70 text-sm max-w-xs">
              Curated luxury for the modern individual. Experience shopping redefined with our carefully selected pieces.
            </p>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wider uppercase">Shop</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/products" className="hover:text-primary-foreground transition-colors">All Products</Link></li>
              <li><Link href="/products?category=clothing" className="hover:text-primary-foreground transition-colors">Clothing</Link></li>
              <li><Link href="/products?category=footwear" className="hover:text-primary-foreground transition-colors">Footwear</Link></li>
              <li><Link href="/products?category=home" className="hover:text-primary-foreground transition-colors">Home & Living</Link></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wider uppercase">Client Care</h4>
            <ul className="space-y-3 text-sm text-primary-foreground/70">
              <li><Link href="/login" className="hover:text-primary-foreground transition-colors">My Account</Link></li>
              <li><Link href="/orders" className="hover:text-primary-foreground transition-colors">Order Tracking</Link></li>
              <li><Link href="/wishlist" className="hover:text-primary-foreground transition-colors">Wishlist</Link></li>
              <li><a href="#" className="hover:text-primary-foreground transition-colors">Returns & Exchanges</a></li>
            </ul>
          </div>
          
          <div>
            <h4 className="font-bold mb-4 text-sm tracking-wider uppercase">Newsletter</h4>
            <p className="text-primary-foreground/70 text-sm mb-4">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form className="flex" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Enter your email address" 
                className="bg-transparent border-b border-primary-foreground/30 py-2 px-0 text-sm w-full focus:outline-none focus:border-primary-foreground transition-colors placeholder:text-primary-foreground/50"
              />
              <button type="submit" className="border-b border-primary-foreground/30 py-2 px-4 text-sm font-bold uppercase tracking-wider hover:border-primary-foreground transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>
        
        <div className="mt-16 pt-8 border-t border-primary-foreground/20 flex flex-col md:flex-row justify-between items-center text-xs text-primary-foreground/50">
          <p>&copy; {new Date().getFullYear()} Luxe Store. All rights reserved.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            <a href="#" className="hover:text-primary-foreground transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary-foreground transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
