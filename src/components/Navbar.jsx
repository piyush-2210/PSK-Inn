import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const links = [
        { name: 'Home', path: '/' },
        { name: 'Rooms', path: '/rooms' },
        { name: 'Banquet', path: '/banquet' },
        { name: 'Catering', path: '/catering' },
        { name: 'Gallery', path: '/gallery' },
        { name: 'Contact', path: '/contact' },
    ];

    return (
        <>
            <header
                style={{
                    position: 'fixed',
                    top: 0,
                    left: 0,
                    right: 0,
                    zIndex: 1000,
                    transition: 'all 0.4s ease',
                    padding: isScrolled ? '1rem 5%' : '1.5rem 5%',
                    backgroundColor: isScrolled ? 'rgba(253, 250, 245, 0.85)' : 'transparent',
                    backdropFilter: isScrolled ? 'blur(12px)' : 'none',
                    borderBottom: isScrolled ? '1px solid rgba(184, 146, 74, 0.15)' : '1px solid transparent'
                }}
            >
                <div style={{ maxWidth: '1440px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>

                    {/* Logo */}
                    <Link to="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
                        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2.2rem', color: 'var(--color-antique-gold)', fontWeight: 600, letterSpacing: '0.05em' }}>
                            PSK INN
                        </span>
                        <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.2em', color: isScrolled ? 'var(--color-deep-charcoal)' : 'var(--color-warm-white)', transition: 'color 0.4s ease', marginTop: '-4px' }}>
                            Hotel & Banquet
                        </span>
                    </Link>

                    {/* Desktop Nav */}
                    <nav style={{ display: 'none', gap: '2rem' }} className="desktop-nav">
                        {links.map((link) => (
                            <Link
                                key={link.name}
                                to={link.path}
                                style={{
                                    fontSize: '1.05rem',
                                    textTransform: 'uppercase',
                                    letterSpacing: '0.1em',
                                    fontWeight: 500,
                                    color: location.pathname === link.path ? 'var(--color-antique-gold)' : (isScrolled ? 'var(--color-deep-charcoal)' : 'var(--color-warm-white)'),
                                    transition: 'color 0.3s ease',
                                    position: 'relative'
                                }}
                                className="nav-link"
                            >
                                {link.name}
                            </Link>
                        ))}
                    </nav>

                    {/* CTA & Mobile Toggle */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                        <Link to="/rooms" className="btn-primary" style={{ padding: '0.85rem 1.8rem', fontSize: '0.95rem', display: 'none' }} id="desktop-book-btn">
                            Book Now
                        </Link>

                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            style={{ display: 'flex', color: isScrolled ? 'var(--color-antique-gold)' : 'var(--color-warm-white)', transition: 'color 0.4s ease' }}
                            className="mobile-toggle"
                        >
                            <Menu size={28} />
                        </button>
                    </div>
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, x: '100%' }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: '100%' }}
                        transition={{ type: 'tween', duration: 0.4 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            right: 0,
                            bottom: 0,
                            width: '100%',
                            maxWidth: '400px',
                            backgroundColor: 'var(--color-warm-white)',
                            zIndex: 1001,
                            padding: '2rem',
                            display: 'flex',
                            flexDirection: 'column',
                            boxShadow: '-10px 0 30px rgba(0,0,0,0.05)'
                        }}
                    >
                        <div style={{ display: 'flex', justifyContent: 'flex-end' }}>
                            <button onClick={() => setMobileMenuOpen(false)} style={{ color: 'var(--color-antique-gold)' }}>
                                <X size={32} />
                            </button>
                        </div>

                        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '4rem' }}>
                            {links.map((link, i) => (
                                <motion.div
                                    key={link.name}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ delay: 0.1 * i + 0.2 }}
                                >
                                    <Link
                                        to={link.path}
                                        onClick={() => setMobileMenuOpen(false)}
                                        style={{
                                            fontFamily: 'var(--font-heading)',
                                            fontSize: '2rem',
                                            color: location.pathname === link.path ? 'var(--color-antique-gold)' : 'var(--color-deep-charcoal)',
                                        }}
                                    >
                                        {link.name}
                                    </Link>
                                </motion.div>
                            ))}

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 0.7 }}
                                style={{ marginTop: '2rem' }}
                            >
                                <Link to="/rooms" onClick={() => setMobileMenuOpen(false)} className="btn-primary" style={{ width: '100%' }}>
                                    Book Your Stay
                                </Link>
                            </motion.div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Dynamic CSS for responsive hiding */}
            <style>{`
        @media (min-width: 992px) {
          .desktop-nav { display: flex !important; }
          #desktop-book-btn { display: inline-flex !important; }
          .mobile-toggle { display: none !important; }
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0%;
          height: 1px;
          background-color: var(--color-antique-gold);
          transition: width 0.3s ease;
        }
        .nav-link:hover::after {
          width: 100%;
        }
      `}</style>
        </>
    );
}
