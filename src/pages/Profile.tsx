import { motion } from 'framer-motion';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/home/Footer';
import { artworks } from '@/data/artworks';
import { 
  User,
  Heart,
  Eye,
  Settings,
  LogOut,
  ChevronRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

// Mock user data
const user = {
  name: 'Alexandra Chen',
  email: 'alex@example.com',
  memberSince: 'March 2024',
  trustScore: 85,
};

const recentlyViewed = artworks.slice(0, 3);
const savedItems = artworks.slice(2, 4);

export default function Profile() {
  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      <section className="pt-32 pb-24 px-6 lg:px-12">
        <div className="container mx-auto max-w-5xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="flex flex-col md:flex-row items-start gap-8 mb-16"
          >
            {/* Avatar */}
            <div className="w-24 h-24 rounded-full bg-gallery-gold/20 flex items-center justify-center">
              <User className="w-10 h-10 text-gallery-gold" />
            </div>

            {/* Info */}
            <div className="flex-1">
              <h1 className="font-display text-4xl md:text-5xl tracking-tight mb-2">
                {user.name}
              </h1>
              <p className="font-body text-muted-foreground mb-4">{user.email}</p>
              <p className="font-body text-sm text-muted-foreground">
                Collector since {user.memberSince}
              </p>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button className="p-3 border border-border rounded-full hover:bg-secondary transition-colors">
                <Settings className="w-5 h-5" />
              </button>
              <button className="p-3 border border-border rounded-full hover:bg-secondary transition-colors text-destructive">
                <LogOut className="w-5 h-5" />
              </button>
            </div>
          </motion.div>

          {/* Trust Meter */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-card rounded-2xl border border-border p-8 mb-12"
          >
            <div className="flex flex-col md:flex-row items-center gap-8">
              {/* Ring */}
              <div className="relative w-32 h-32">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="hsl(var(--border))"
                    strokeWidth="8"
                  />
                  <motion.circle
                    cx="50"
                    cy="50"
                    r="45"
                    fill="none"
                    stroke="hsl(var(--gallery-gold))"
                    strokeWidth="8"
                    strokeLinecap="round"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: user.trustScore / 100 }}
                    transition={{ duration: 1.5, delay: 0.5, ease: 'easeOut' }}
                    style={{
                      strokeDasharray: '283',
                      strokeDashoffset: '0',
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="font-display text-3xl">{user.trustScore}</span>
                </div>
              </div>

              {/* Explanation */}
              <div className="flex-1 text-center md:text-left">
                <h3 className="font-display text-2xl mb-3">Your Trust Score</h3>
                <p className="font-body text-muted-foreground leading-relaxed">
                  Trust grows when pricing stays stable and fair. Your score reflects our mutual respect—the more you explore, the stronger your protection.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Recently Viewed */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <Eye className="w-5 h-5 text-muted-foreground" />
                <h3 className="font-display text-xl">Recently Viewed</h3>
              </div>

              <div className="space-y-4">
                {recentlyViewed.map((artwork) => (
                  <Link
                    key={artwork.id}
                    to={`/artwork/${artwork.id}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-sm group-hover:text-gallery-gold transition-colors truncate">
                        {artwork.title}
                      </h4>
                      <p className="font-body text-xs text-muted-foreground">
                        {artwork.artist}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </Link>
                ))}
              </div>
            </motion.div>

            {/* Saved Items */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="bg-card rounded-2xl border border-border p-6"
            >
              <div className="flex items-center gap-3 mb-6">
                <Heart className="w-5 h-5 text-muted-foreground" />
                <h3 className="font-display text-xl">Saved Items</h3>
              </div>

              <div className="space-y-4">
                {savedItems.map((artwork) => (
                  <Link
                    key={artwork.id}
                    to={`/artwork/${artwork.id}`}
                    className="flex items-center gap-4 group"
                  >
                    <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0">
                      <img
                        src={artwork.image}
                        alt={artwork.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <h4 className="font-display text-sm group-hover:text-gallery-gold transition-colors truncate">
                        {artwork.title}
                      </h4>
                      <p className="font-body text-xs text-muted-foreground">
                        ${artwork.currentPrice.toLocaleString()}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-muted-foreground" />
                  </Link>
                ))}
              </div>

              <Link
                to="/wishlist"
                className="block mt-6 text-center font-body text-sm text-gallery-gold hover:underline"
              >
                View all saved items
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
