import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { Navigation } from '@/components/layout/Navigation';
import { Footer } from '@/components/home/Footer';
import { 
  Shield, 
  TrendingDown, 
  Heart, 
  Eye,
  Scale,
  Clock,
  Users,
  Sparkles
} from 'lucide-react';

const principles = [
  {
    icon: Shield,
    title: 'Price Protection',
    description: 'When you view a piece, we lock your quoted price. Even if demand rises while you decide, your price stays the same. No pressure, no games.',
    detail: 'This protection lasts for 72 hours from your first view, giving you time to truly consider the artwork.',
  },
  {
    icon: TrendingDown,
    title: 'No Artificial Urgency',
    description: "You'll never see countdown timers, \"only 2 left\" warnings, or flash sales on our platform. Art deserves contemplation, not rushed decisions.",
    detail: 'Studies show that pressure tactics lead to buyer remorse. We want you to love your purchase for years to come.',
  },
  {
    icon: Scale,
    title: 'Transparent Pricing',
    description: 'Every price has a story. We show you the factors that influence cost: artist reputation, materials, edition size, and market context.',
    detail: 'We believe informed buyers make happier collectors. No hidden fees, no surprise charges at checkout.',
  },
  {
    icon: Heart,
    title: 'Trust Over Profit',
    description: 'Sometimes, we choose not to raise prices even when demand would justify it. Building lasting relationships matters more than short-term gains.',
    detail: 'Our repeat customer rate speaks for itself: 73% of collectors return within a year.',
  },
];

const stats = [
  { value: '0', label: 'Countdown Timers', icon: Clock },
  { value: '73%', label: 'Repeat Collectors', icon: Users },
  { value: '100%', label: 'Price Transparency', icon: Eye },
  { value: '∞', label: 'Decision Time', icon: Sparkles },
];

export default function Trust() {
  const heroRef = useRef<HTMLDivElement>(null);
  const principlesRef = useRef<HTMLDivElement>(null);
  const heroInView = useInView(heroRef, { once: true });
  const principlesInView = useInView(principlesRef, { once: true, margin: '-100px' });

  return (
    <main className="min-h-screen bg-background">
      <Navigation />

      {/* Hero Section */}
      <section ref={heroRef} className="pt-40 pb-24 px-6 lg:px-12">
        <div className="container mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={heroInView ? { scale: 1 } : {}}
            transition={{ duration: 0.5 }}
            className="w-20 h-20 rounded-full gold-gradient mx-auto mb-10 flex items-center justify-center"
          >
            <Shield className="w-10 h-10 text-primary-foreground" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-5xl md:text-6xl lg:text-7xl tracking-tight mb-8"
          >
            Art, Not Anxiety
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="font-body text-xl text-muted-foreground leading-relaxed mb-12"
          >
            In an industry built on scarcity and urgency, we chose a different path.
            <br />
            Here's why aggressive pricing breaks trust—and how we protect yours.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={heroInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex justify-center"
          >
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-8 py-4 bg-foreground text-background font-body text-sm tracking-wide rounded-full hover:bg-foreground/90 transition-colors"
            >
              Experience the difference
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-6 lg:px-12 bg-secondary/50">
        <div className="container mx-auto">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={heroInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.8 + index * 0.1 }}
                className="text-center"
              >
                <div className="w-12 h-12 rounded-full bg-background mx-auto mb-4 flex items-center justify-center">
                  <stat.icon className="w-5 h-5 text-gallery-gold" />
                </div>
                <div className="font-display text-3xl md:text-4xl mb-2">{stat.value}</div>
                <div className="font-body text-sm text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Principles Section */}
      <section ref={principlesRef} className="py-32 px-6 lg:px-12">
        <div className="container mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={principlesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="text-center mb-20"
          >
            <span className="font-body text-sm tracking-widest uppercase text-gallery-gold mb-4 block">
              Our Principles
            </span>
            <h2 className="font-display text-4xl md:text-5xl tracking-tight">
              How We Protect Your Trust
            </h2>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                initial={{ opacity: 0, y: 40 }}
                animate={principlesInView ? { opacity: 1, y: 0 } : {}}
                transition={{
                  duration: 0.8,
                  delay: 0.2 + index * 0.1,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group p-8 lg:p-10 rounded-2xl border border-border hover:border-gallery-gold/30 transition-all duration-500 hover:shadow-lg"
              >
                <div className="w-14 h-14 rounded-full bg-gallery-gold/10 mb-6 flex items-center justify-center group-hover:bg-gallery-gold/20 transition-colors">
                  <principle.icon className="w-6 h-6 text-gallery-gold" />
                </div>

                <h3 className="font-display text-2xl mb-4">{principle.title}</h3>

                <p className="font-body text-muted-foreground leading-relaxed mb-4">
                  {principle.description}
                </p>

                <p className="font-body text-sm text-muted-foreground/70 italic">
                  {principle.detail}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6 lg:px-12 bg-gallery-charcoal text-primary-foreground">
        <div className="container mx-auto text-center max-w-3xl">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="font-display text-4xl md:text-5xl tracking-tight mb-6"
          >
            Ready to experience art shopping without the stress?
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="font-body text-lg text-primary-foreground/70 mb-10"
          >
            Browse at your pace. Decide in your time. We'll be here.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 px-10 py-4 bg-primary-foreground text-foreground font-body text-sm tracking-wide rounded-full hover:shadow-lg transition-all"
            >
              Enter the Gallery
            </Link>
          </motion.div>
        </div>
      </section>

      <Footer />
    </main>
  );
}
