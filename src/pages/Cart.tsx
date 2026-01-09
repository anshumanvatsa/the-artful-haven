import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/home/Footer';
import { artworks } from '@/data/artworks';
import { Trash2, Plus, Minus, Shield, ArrowRight } from 'lucide-react';

// Mock cart data
const initialCartItems = [
  { artworkId: '1', quantity: 1 },
  { artworkId: '2', quantity: 2 },
];

export default function Cart() {
  const [cartItems, setCartItems] = useState(initialCartItems);

  const getArtwork = (id: string) => artworks.find((a) => a.id === id);

  const updateQuantity = (artworkId: string, delta: number) => {
    setCartItems((items) =>
      items.map((item) =>
        item.artworkId === artworkId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeItem = (artworkId: string) => {
    setCartItems((items) => items.filter((item) => item.artworkId !== artworkId));
  };

  const subtotal = cartItems.reduce((sum, item) => {
    const artwork = getArtwork(item.artworkId);
    return sum + (artwork?.currentPrice || 0) * item.quantity;
  }, 0);

  const shipping = 0; // Free shipping
  const total = subtotal + shipping;

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-24 px-6 lg:px-12">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h1 className="font-display text-5xl md:text-6xl tracking-tight mb-4">
              Your Cart
            </h1>
            <p className="font-body text-muted-foreground">
              Take your time. Your prices are protected.
            </p>
          </motion.div>

          {cartItems.length === 0 ? (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="font-body text-lg text-muted-foreground mb-8">
                Your cart is empty
              </p>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-body text-sm tracking-wide rounded-full"
              >
                Explore the Gallery
              </Link>
            </motion.div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
              {/* Cart Items */}
              <div className="lg:col-span-2 space-y-6">
                {cartItems.map((item, index) => {
                  const artwork = getArtwork(item.artworkId);
                  if (!artwork) return null;

                  return (
                    <motion.div
                      key={item.artworkId}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.1 }}
                      className="flex gap-6 p-6 bg-card rounded-2xl border border-border"
                    >
                      {/* Image */}
                      <Link to={`/artwork/${artwork.id}`} className="flex-shrink-0">
                        <div className="w-28 h-28 rounded-xl overflow-hidden">
                          <img
                            src={artwork.image}
                            alt={artwork.title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      </Link>

                      {/* Details */}
                      <div className="flex-1 min-w-0">
                        <Link to={`/artwork/${artwork.id}`}>
                          <h3 className="font-display text-lg mb-1 hover:text-gallery-gold transition-colors">
                            {artwork.title}
                          </h3>
                        </Link>
                        <p className="font-body text-sm text-muted-foreground mb-3">
                          {artwork.artist} · {artwork.edition}
                        </p>

                        <div className="flex items-center gap-4">
                          {/* Quantity */}
                          <div className="flex items-center gap-2 border border-border rounded-full px-1 py-0.5">
                            <button
                              onClick={() => updateQuantity(item.artworkId, -1)}
                              className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="font-body text-sm w-6 text-center">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.artworkId, 1)}
                              className="w-7 h-7 flex items-center justify-center text-muted-foreground hover:text-foreground"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          {/* Remove */}
                          <button
                            onClick={() => removeItem(item.artworkId)}
                            className="text-muted-foreground hover:text-destructive transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <span className="font-display text-lg">
                          ${(artwork.currentPrice * item.quantity).toLocaleString()}
                        </span>
                        {item.quantity > 1 && (
                          <p className="font-body text-xs text-muted-foreground mt-1">
                            ${artwork.currentPrice.toLocaleString()} each
                          </p>
                        )}
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="sticky top-32 p-8 bg-secondary/30 rounded-2xl"
                >
                  <h3 className="font-display text-xl mb-6">Order Summary</h3>

                  <div className="space-y-4 mb-6">
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-muted-foreground">Subtotal</span>
                      <span>${subtotal.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between font-body text-sm">
                      <span className="text-muted-foreground">Shipping</span>
                      <span className="text-green-600">Free</span>
                    </div>
                    <div className="border-t border-border pt-4">
                      <div className="flex justify-between font-display text-lg">
                        <span>Total</span>
                        <span>${total.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>

                  {/* Trust Message */}
                  <div className="flex items-start gap-3 p-4 bg-gallery-gold/10 rounded-xl mb-6">
                    <Shield className="w-5 h-5 text-gallery-gold flex-shrink-0 mt-0.5" />
                    <p className="font-body text-sm text-muted-foreground">
                      Your prices are protected from sudden changes.
                    </p>
                  </div>

                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-foreground text-background font-body text-sm tracking-wide rounded-full flex items-center justify-center gap-2"
                  >
                    Proceed to Checkout
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>

                  <p className="font-body text-xs text-center text-muted-foreground mt-4">
                    Secure checkout powered by Stripe
                  </p>
                </motion.div>
              </div>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </main>
  );
}
