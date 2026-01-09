import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/home/Footer';
import { artworks } from '@/data/artworks';
import { 
  Heart, 
  ShoppingBag, 
  Shield, 
  TrendingDown, 
  Eye,
  ChevronLeft,
  Plus,
  Minus,
  Check
} from 'lucide-react';

export default function ArtworkDetail() {
  const { id } = useParams<{ id: string }>();
  const artwork = artworks.find((a) => a.id === id);
  const [quantity, setQuantity] = useState(1);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [showFullscreen, setShowFullscreen] = useState(false);

  if (!artwork) {
    return (
      <main className="min-h-screen bg-background">
        <Navigation />
        <div className="pt-32 pb-32 px-6 text-center">
          <h1 className="font-display text-4xl mb-4">Artwork not found</h1>
          <Link to="/gallery" className="text-gallery-gold hover:underline">
            Return to gallery
          </Link>
        </div>
        <Footer />
      </main>
    );
  }

  const demandInfo = {
    low: { label: 'Stable', color: 'text-green-600', bg: 'bg-green-100' },
    medium: { label: 'Moderate', color: 'text-yellow-600', bg: 'bg-yellow-100' },
    high: { label: 'High Interest', color: 'text-orange-600', bg: 'bg-orange-100' },
  };

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Breadcrumb */}
      <section className="pt-28 px-6 lg:px-12">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ChevronLeft className="w-4 h-4" />
              Back to Gallery
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-12 px-6 lg:px-12">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            {/* Image Section */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative"
            >
              <div
                onClick={() => setShowFullscreen(true)}
                className="relative aspect-[3/4] rounded-2xl overflow-hidden cursor-zoom-in group"
              >
                <motion.img
                  src={artwork.image}
                  alt={artwork.title}
                  className="w-full h-full object-cover"
                  whileHover={{ scale: 1.02 }}
                  transition={{ duration: 0.8 }}
                />
                
                {/* Zoom Hint */}
                <div className="absolute inset-0 flex items-center justify-center bg-foreground/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <span className="font-body text-sm text-primary-foreground bg-foreground/50 backdrop-blur-sm px-4 py-2 rounded-full">
                    Click to view full size
                  </span>
                </div>
              </div>

              {/* Badges */}
              <div className="absolute top-6 left-6 flex flex-col gap-2">
                {artwork.badges.map((badge) => (
                  <span key={badge} className="trust-badge backdrop-blur-sm">
                    {badge}
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Details Section */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="lg:sticky lg:top-32 lg:self-start"
            >
              {/* Artist & Title */}
              <div className="mb-8">
                <p className="font-body text-sm uppercase tracking-widest text-gallery-gold mb-3">
                  {artwork.artist}
                </p>
                <h1 className="font-display text-4xl md:text-5xl tracking-tight mb-4">
                  {artwork.title}
                </h1>
                <p className="font-body text-muted-foreground leading-relaxed">
                  {artwork.description}
                </p>
              </div>

              {/* Edition & Availability */}
              <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border">
                <span className="font-body text-sm bg-secondary px-4 py-2 rounded-full">
                  {artwork.edition}
                </span>
                <span className="font-body text-sm text-muted-foreground">
                  {artwork.available} of {artwork.total} available
                </span>
              </div>

              {/* Price Section */}
              <div className="mb-8">
                <div className="flex items-baseline gap-4 mb-4">
                  <span className="font-display text-4xl">
                    ${artwork.currentPrice.toLocaleString()}
                  </span>
                  {artwork.basePrice !== artwork.currentPrice && (
                    <span className="font-body text-lg text-muted-foreground line-through">
                      ${artwork.basePrice.toLocaleString()}
                    </span>
                  )}
                </div>

                {/* Trust Message */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5 }}
                  className="inline-flex items-center gap-2 text-gallery-gold"
                >
                  <Shield className="w-4 h-4" />
                  <span className="font-body text-sm">Price protected during your decision</span>
                </motion.div>
              </div>

              {/* Why This Price */}
              <div className="bg-secondary/50 rounded-2xl p-6 mb-8">
                <h3 className="font-display text-lg mb-4">Why this price feels fair</h3>
                
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center">
                        <TrendingDown className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="font-body text-sm">Demand Level</span>
                    </div>
                    <span className={`font-body text-sm px-3 py-1 rounded-full ${demandInfo[artwork.demandLevel].bg} ${demandInfo[artwork.demandLevel].color}`}>
                      {demandInfo[artwork.demandLevel].label}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center">
                        <Eye className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="font-body text-sm">Availability</span>
                    </div>
                    <span className="font-body text-sm text-muted-foreground">
                      {artwork.available} remaining
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-background flex items-center justify-center">
                        <Shield className="w-4 h-4 text-muted-foreground" />
                      </div>
                      <span className="font-body text-sm">Trust Protection</span>
                    </div>
                    <span className="font-body text-sm text-green-600 flex items-center gap-1">
                      <Check className="w-3 h-3" /> Applied
                    </span>
                  </div>
                </div>
              </div>

              {/* Quantity & Actions */}
              <div className="space-y-4">
                {/* Quantity Selector */}
                {artwork.available > 1 && (
                  <div className="flex items-center gap-4">
                    <span className="font-body text-sm text-muted-foreground">Quantity</span>
                    <div className="flex items-center gap-3 border border-border rounded-full px-2 py-1">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Minus className="w-4 h-4" />
                      </button>
                      <span className="font-body text-sm w-8 text-center">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(artwork.available, quantity + 1))}
                        className="w-8 h-8 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}

                {/* Add to Cart */}
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="w-full py-4 bg-foreground text-background font-body text-sm tracking-wide rounded-full flex items-center justify-center gap-3 hover:bg-foreground/90 transition-colors"
                >
                  <ShoppingBag className="w-5 h-5" />
                  Add to Cart
                </motion.button>

                {/* Wishlist */}
                <motion.button
                  onClick={() => setIsWishlisted(!isWishlisted)}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full py-4 border font-body text-sm tracking-wide rounded-full flex items-center justify-center gap-3 transition-all ${
                    isWishlisted
                      ? 'border-gallery-gold bg-gallery-gold/10 text-gallery-gold'
                      : 'border-border text-foreground hover:border-foreground'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
                  {isWishlisted ? 'Saved to Wishlist' : 'Add to Wishlist'}
                </motion.button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Fullscreen Modal */}
      <AnimatePresence>
        {showFullscreen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowFullscreen(false)}
            className="fixed inset-0 z-50 bg-foreground/95 backdrop-blur-md flex items-center justify-center cursor-zoom-out p-8"
          >
            <motion.img
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              src={artwork.image}
              alt={artwork.title}
              className="max-w-full max-h-full object-contain rounded-lg"
            />
          </motion.div>
        )}
      </AnimatePresence>

      <Footer />
    </main>
  );
}
