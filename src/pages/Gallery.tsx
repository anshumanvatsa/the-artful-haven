import { useState, useMemo } from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/home/Footer';
import { artworks } from '@/data/artworks';
import { Heart, Filter, Grid, LayoutGrid } from 'lucide-react';

const categories = [
  { id: 'all', label: 'All Works' },
  { id: 'original', label: 'Originals' },
  { id: 'print', label: 'Prints' },
  { id: 'fabric', label: 'Fabric' },
  { id: 'paper', label: 'Paper' },
];

export default function Gallery() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeCategory = searchParams.get('category') || 'all';
  const [layout, setLayout] = useState<'masonry' | 'grid'>('masonry');
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  const filteredArtworks = useMemo(() => {
    if (activeCategory === 'all') return artworks;
    return artworks.filter((a) => a.category === activeCategory);
  }, [activeCategory]);

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="text-center"
          >
            <span className="font-body text-sm tracking-widest uppercase text-gallery-gold mb-4 block">
              The Collection
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight mb-6">
              Gallery
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Each piece tells a story. Each price respects your trust.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="px-6 lg:px-12 pb-12">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="flex flex-col md:flex-row items-center justify-between gap-6"
          >
            {/* Category Tabs */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setSearchParams(cat.id === 'all' ? {} : { category: cat.id })}
                  className={`px-5 py-2.5 rounded-full font-body text-sm transition-all duration-300 whitespace-nowrap ${
                    activeCategory === cat.id
                      ? 'bg-foreground text-background'
                      : 'bg-secondary text-muted-foreground hover:bg-muted'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            {/* Layout Toggle */}
            <div className="flex items-center gap-4">
              <span className="font-body text-sm text-muted-foreground">
                {filteredArtworks.length} works
              </span>
              <div className="flex items-center gap-1 border border-border rounded-full p-1">
                <button
                  onClick={() => setLayout('masonry')}
                  className={`p-2 rounded-full transition-colors ${
                    layout === 'masonry' ? 'bg-foreground text-background' : 'text-muted-foreground'
                  }`}
                >
                  <LayoutGrid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setLayout('grid')}
                  className={`p-2 rounded-full transition-colors ${
                    layout === 'grid' ? 'bg-foreground text-background' : 'text-muted-foreground'
                  }`}
                >
                  <Grid className="w-4 h-4" />
                </button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Artwork Grid */}
      <section ref={containerRef} className="px-6 lg:px-12 pb-32">
        <div className="container mx-auto">
          <div
            className={`grid gap-6 lg:gap-8 ${
              layout === 'masonry'
                ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
                : 'grid-cols-2 md:grid-cols-3 lg:grid-cols-4'
            }`}
          >
            {filteredArtworks.map((artwork, index) => (
              <GalleryCard
                key={artwork.id}
                artwork={artwork}
                index={index}
                isInView={isInView}
                layout={layout}
              />
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}

interface GalleryCardProps {
  artwork: (typeof artworks)[0];
  index: number;
  isInView: boolean;
  layout: 'masonry' | 'grid';
}

function GalleryCard({ artwork, index, isInView, layout }: GalleryCardProps) {
  // Varying heights for masonry
  const heights = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]'];
  const heightClass = layout === 'masonry' ? heights[index % 3] : 'aspect-[3/4]';

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.05 * index,
        ease: [0.16, 1, 0.3, 1],
      }}
      className="group"
    >
      <Link to={`/artwork/${artwork.id}`}>
        <div className={`relative overflow-hidden rounded-xl ${heightClass} bg-muted gallery-card`}>
          {/* Image */}
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.06 }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-foreground/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            {artwork.badges.slice(0, 1).map((badge) => (
              <span key={badge} className="trust-badge backdrop-blur-sm text-xs">
                {badge}
              </span>
            ))}
          </div>

          {/* Wishlist */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          >
            <Heart className="w-4 h-4" />
          </motion.button>

          {/* Content */}
          <div className="absolute inset-x-0 bottom-0 p-5 transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="font-body text-xs uppercase tracking-wider text-primary-foreground/70 mb-1">
              {artwork.artist}
            </p>
            <h3 className="font-display text-lg text-primary-foreground mb-2">
              {artwork.title}
            </h3>
            <span className="font-body text-sm text-primary-foreground">
              ${artwork.currentPrice.toLocaleString()}
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
