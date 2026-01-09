import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const footerLinks = {
  gallery: [
    { label: 'All Artworks', href: '/gallery' },
    { label: 'Original Paintings', href: '/gallery?category=original' },
    { label: 'Limited Prints', href: '/gallery?category=print' },
    { label: 'Art on Fabric', href: '/gallery?category=fabric' },
  ],
  about: [
    { label: 'Our Story', href: '/about' },
    { label: 'Trust Promise', href: '/trust' },
    { label: 'Artists', href: '/artists' },
    { label: 'Press', href: '/press' },
  ],
  support: [
    { label: 'Contact', href: '/contact' },
    { label: 'Shipping', href: '/shipping' },
    { label: 'Returns', href: '/returns' },
    { label: 'FAQ', href: '/faq' },
  ],
};

export function Footer() {
  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-6 lg:px-12">
        {/* Main Footer */}
        <div className="py-20 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <span className="font-display text-2xl tracking-tight">
                Artisan<span className="text-gallery-gold">.</span>
              </span>
            </Link>
            <p className="font-body text-sm text-muted-foreground leading-relaxed mb-6">
              A gallery experience built on trust, transparency, and respect for both art and collector.
            </p>
            <div className="flex gap-4">
              {['Instagram', 'Pinterest', 'Twitter'].map((social) => (
                <motion.a
                  key={social}
                  href="#"
                  whileHover={{ y: -2 }}
                  className="font-body text-xs uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
                >
                  {social}
                </motion.a>
              ))}
            </div>
          </div>

          {/* Links */}
          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-6">Gallery</h4>
            <ul className="space-y-4">
              {footerLinks.gallery.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-6">About</h4>
            <ul className="space-y-4">
              {footerLinks.about.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-display text-sm uppercase tracking-wider mb-6">Support</h4>
            <ul className="space-y-4">
              {footerLinks.support.map((link) => (
                <li key={link.href}>
                  <Link
                    to={link.href}
                    className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-xs text-muted-foreground">
            © 2024 Artisan Gallery. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms" className="font-body text-xs text-muted-foreground hover:text-foreground transition-colors">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
