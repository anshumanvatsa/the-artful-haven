import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import artwork1 from '@/assets/artwork-1.jpg';
import artwork2 from '@/assets/artwork-2.jpg';
import artwork3 from '@/assets/artwork-3.jpg';
import artwork4 from '@/assets/artwork-4.jpg';

const collections = [
  {
    id: 'original',
    title: 'Original Paintings',
    description: 'One-of-a-kind masterpieces',
    image: artwork4,
  },
  {
    id: 'print',
    title: 'Limited Edition Prints',
    description: 'Museum-quality reproductions',
    image: artwork2,
  },
  {
    id: 'fabric',
    title: 'Art on Fabric',
    description: 'Wearable art',
    image: artwork1,
  },
  {
    id: 'paper',
    title: 'Art on Paper',
    description: 'Intimate pieces',
    image: artwork3,
  },
];

export function FeaturedCollections() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section ref={containerRef} className="py-32 px-6 lg:px-12 gallery-gradient">
      <div className="container mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center mb-20"
        >
          <span className="font-body text-sm tracking-widest uppercase text-gallery-gold mb-4 block">
            Curated Collections
          </span>
          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight">
            Explore the Exhibition
          </h2>
        </motion.div>

        {/* Collections Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {collections.map((collection, index) => (
            <CollectionCard
              key={collection.id}
              collection={collection}
              index={index}
              isInView={isInView}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

interface CollectionCardProps {
  collection: (typeof collections)[0];
  index: number;
  isInView: boolean;
}

function CollectionCard({ collection, index, isInView }: CollectionCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: 0.2 + index * 0.15,
        ease: [0.16, 1, 0.3, 1],
      }}
    >
      <Link
        to={`/gallery?category=${collection.id}`}
        className="group block relative overflow-hidden rounded-2xl aspect-[4/3] cursor-pointer"
      >
        {/* Image */}
        <motion.div
          className="absolute inset-0"
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <img
            src={collection.image}
            alt={collection.title}
            className="w-full h-full object-cover"
          />
        </motion.div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-foreground/80 via-foreground/20 to-transparent" />

        {/* Content */}
        <div className="absolute inset-0 flex flex-col justify-end p-8 lg:p-12">
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            whileHover={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="mb-4"
          >
            <span className="font-body text-sm text-primary-foreground/70">
              {collection.description}
            </span>
          </motion.div>

          <div className="flex items-end justify-between">
            <h3 className="font-display text-2xl lg:text-3xl text-primary-foreground">
              {collection.title}
            </h3>

            <motion.div
              className="w-12 h-12 rounded-full border border-primary-foreground/30 flex items-center justify-center text-primary-foreground group-hover:bg-primary-foreground group-hover:text-foreground transition-all duration-300"
              whileHover={{ scale: 1.1 }}
            >
              <ArrowRight className="w-5 h-5" />
            </motion.div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}
