import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Shield, TrendingDown, Heart, Eye } from 'lucide-react';

const trustPoints = [
  {
    icon: Shield,
    title: 'Price Protection',
    description: 'Your quoted price is locked. No surprise increases during your decision time.',
  },
  {
    icon: TrendingDown,
    title: 'No Artificial Urgency',
    description: 'We never use countdown timers or pressure tactics. Art deserves contemplation.',
  },
  {
    icon: Heart,
    title: 'Ethical Pricing',
    description: 'Prices reflect true value, not manufactured scarcity or demand manipulation.',
  },
  {
    icon: Eye,
    title: 'Full Transparency',
    description: 'See exactly why each piece is priced as it is. No hidden calculations.',
  },
];

export function TrustSection() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, margin: '-100px' });

  return (
    <section
      ref={containerRef}
      className="py-32 px-6 lg:px-12 bg-gallery-charcoal text-primary-foreground relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, currentColor 1px, transparent 0)`,
          backgroundSize: '40px 40px',
        }} />
      </div>

      <div className="container mx-auto relative z-10">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-center max-w-3xl mx-auto mb-20"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={isInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="w-16 h-16 rounded-full gold-gradient mx-auto mb-8 flex items-center justify-center"
          >
            <Shield className="w-8 h-8 text-primary-foreground" />
          </motion.div>

          <h2 className="font-display text-4xl md:text-5xl lg:text-6xl tracking-tight mb-6">
            Our Promise
          </h2>

          <p className="font-body text-lg text-primary-foreground/70 leading-relaxed">
            In a world of aggressive sales tactics, we chose a different path.
            Art should be discovered with joy, not purchased under pressure.
          </p>
        </motion.div>

        {/* Trust Points Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          {trustPoints.map((point, index) => (
            <motion.div
              key={point.title}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{
                duration: 0.8,
                delay: 0.3 + index * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="text-center p-8 rounded-2xl border border-primary-foreground/10 hover:border-gallery-gold/30 transition-colors duration-300"
            >
              <div className="w-12 h-12 rounded-full bg-gallery-gold/10 mx-auto mb-6 flex items-center justify-center">
                <point.icon className="w-6 h-6 text-gallery-gold" />
              </div>

              <h3 className="font-display text-xl mb-3">{point.title}</h3>

              <p className="font-body text-sm text-primary-foreground/60 leading-relaxed">
                {point.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center"
        >
          <Link
            to="/trust"
            className="inline-flex items-center gap-2 font-body text-sm tracking-wide text-gallery-gold hover:text-gallery-gold-muted transition-colors"
          >
            Learn more about our ethics
            <motion.span
              animate={{ x: [0, 5, 0] }}
              transition={{ repeat: Infinity, duration: 1.5 }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
