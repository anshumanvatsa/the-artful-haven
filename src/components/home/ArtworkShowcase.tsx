import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { artworks } from '@/data/artworks';
import { Heart } from 'lucide-react';

export function ArtworkShowcase() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-12 bg-background">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6"
        >
          <div>
            <span className="font-body text-sm tracking-widest uppercase text-gallery-gold mb-4 block">
              Featured Works
            </span>
            <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight">
              Selected Pieces
            </h2>
          </div>

          <Link
            to="/gallery"
            className="font-body text-sm tracking-wide text-muted-foreground hover:text-foreground transition-colors underline underline-offset-4"
          >
            View all artworks
          </Link>
        </motion.div>

        {/* Masonry Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {artworks.slice(0, 6).map((artwork, index) => (
            <ArtworkCard
              key={artwork.id}
              artwork={artwork}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface ArtworkCardProps {
  artwork: (typeof artworks)[0];
  index: number;
  isInView: boolean;
}

function ArtworkCard({ artwork, index, isInView }: ArtworkCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: cardRef,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [50, -50]);

  // Vary heights for masonry effect
  const heights = ['aspect-[3/4]', 'aspect-square', 'aspect-[4/5]'];
  const heightClass = heights[index % 3];

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 80 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 1,
        delay: 0.1 + index * 0.1,
        ease: [0.16, 1, 0.3, 1],
      }}
      style={{ y: index % 2 === 0 ? y : undefined }}
      className={`group ${index === 0 ? 'md:col-span-2 lg:col-span-1' : ''}`}
    >
      <Link to={`/artwork/${artwork.id}`}>
        <div className={`relative overflow-hidden rounded-xl ${heightClass} bg-muted gallery-card`}>
          {/* Image */}
          <motion.div
            className="absolute inset-0"
            whileHover={{ scale: 1.08 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={artwork.image}
              alt={artwork.title}
              className="w-full h-full object-cover"
            />
          </motion.div>

          {/* Hover Overlay */}
          <motion.div
            className="absolute inset-0 bg-foreground/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
          />

          {/* Badges */}
          <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
            {artwork.badges.map((badge) => (
              <span
                key={badge}
                className="trust-badge backdrop-blur-sm"
              >
                {badge}
              </span>
            ))}
          </div>

          {/* Wishlist Button */}
          <motion.button
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-background/80 backdrop-blur-sm flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10"
          >
            <Heart className="w-5 h-5 text-foreground" />
          </motion.button>

          {/* Content (visible on hover) */}
          <div className="absolute inset-x-0 bottom-0 p-6 transform translate-y-4 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-500">
            <p className="font-body text-xs uppercase tracking-wider text-primary-foreground/70 mb-2">
              {artwork.artist}
            </p>
            <h3 className="font-display text-xl lg:text-2xl text-primary-foreground mb-3">
              {artwork.title}
            </h3>
            <div className="flex items-baseline gap-2">
              <span className="font-body text-lg text-primary-foreground">
                ${artwork.currentPrice.toLocaleString()}
              </span>
              <span className="font-body text-sm text-primary-foreground/60">
                {artwork.edition}
              </span>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
