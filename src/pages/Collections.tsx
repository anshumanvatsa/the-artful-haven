import { Link } from 'react-router-dom';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/home/Footer';
import { collections, artworks } from '@/data/artworks';
import { ArrowRight } from 'lucide-react';

export default function Collections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-50px' });

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Header */}
      <section className="pt-32 pb-16 px-6 lg:px-12">
        <div className="container mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
            <span className="font-body text-sm tracking-widest uppercase text-gallery-gold mb-4 block">
              Curated Selections
            </span>
            <h1 className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight mb-6">
              Collections
            </h1>
            <p className="font-body text-lg text-muted-foreground max-w-2xl mx-auto">
              Explore our carefully curated collections, each telling its own unique story.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Collections Grid */}
      <section ref={containerRef} className="py-16 px-6 lg:px-12">
        <div className="container mx-auto">
          <div className="space-y-32">
            {collections.map((collection, index) => {
              const collectionArtworks = artworks.filter(
                (a) => a.category === collection.id
              );
              const previewImage = collectionArtworks[0]?.image;

              return (
                <motion.div
                  key={collection.id}
                  initial={{ opacity: 0, y: 60 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{
                    duration: 1,
                    delay: index * 0.2,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center ${
                    index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                  }`}
                >
                  {/* Image */}
                  <motion.div
                    className={`relative ${index % 2 === 1 ? 'lg:order-2' : ''}`}
                    whileHover={{ scale: 1.02 }}
                    transition={{ duration: 0.5 }}
                  >
                    <Link
                      to={`/gallery?category=${collection.id}`}
                      className="block relative aspect-[4/3] rounded-2xl overflow-hidden group"
                    >
                      {previewImage && (
                        <motion.img
                          src={previewImage}
                          alt={collection.title}
                          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent" />
                      
                      {/* Hover Arrow */}
                      <motion.div
                        className="absolute bottom-6 right-6 w-14 h-14 rounded-full border-2 border-primary-foreground/50 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                        whileHover={{ scale: 1.1 }}
                      >
                        <ArrowRight className="w-6 h-6 text-primary-foreground" />
                      </motion.div>
                    </Link>
                  </motion.div>

                  {/* Content */}
                  <div className={`${index % 2 === 1 ? 'lg:order-1' : ''}`}>
                    <span className="font-body text-sm tracking-widest uppercase text-gallery-gold mb-4 block">
                      {collection.count} {collection.count === 1 ? 'Piece' : 'Pieces'}
                    </span>
                    <h2 className="font-display text-4xl md:text-5xl tracking-tight mb-6">
                      {collection.title}
                    </h2>
                    <p className="font-body text-lg text-muted-foreground leading-relaxed mb-8">
                      {collection.description}
                    </p>
                    <Link
                      to={`/gallery?category=${collection.id}`}
                      className="inline-flex items-center gap-3 font-body text-sm tracking-wide group"
                    >
                      <span className="border-b border-foreground pb-1 group-hover:border-gallery-gold group-hover:text-gallery-gold transition-colors">
                        Explore collection
                      </span>
                      <motion.span
                        animate={{ x: [0, 5, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                      >
                        <ArrowRight className="w-4 h-4" />
                      </motion.span>
                    </Link>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
