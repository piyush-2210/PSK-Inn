import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ZoomIn, X, Play } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function Gallery() {
    const [filter, setFilter] = useState('All');
    const [lightboxIndex, setLightboxIndex] = useState(null);

    const categories = ['All', 'Rooms', 'Banquet', 'Dining', 'Exterior', 'Events'];

    const images = [
        { id: 1, type: 'Exterior', src: 'https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80', height: 400 },
        { id: 2, type: 'Rooms', src: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80', height: 300 },
        { id: 3, type: 'Banquet', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80', height: 500 },
        { id: 4, type: 'Dining', src: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80', height: 350 },
        { id: 5, type: 'Events', src: 'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80', height: 450 },
        { id: 6, type: 'Rooms', src: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80', height: 400 },
        { id: 7, type: 'Dining', src: 'https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80', height: 300 },
        { id: 8, type: 'Exterior', src: 'https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80', height: 500 },
        { id: 9, type: 'Banquet', src: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80', height: 350 },
    ];

    const filteredImages = filter === 'All' ? images : images.filter(img => img.type === filter);

    const prevImage = (e) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex(lightboxIndex === 0 ? filteredImages.length - 1 : lightboxIndex - 1);
        }
    };

    const nextImage = (e) => {
        e.stopPropagation();
        if (lightboxIndex !== null) {
            setLightboxIndex(lightboxIndex === filteredImages.length - 1 ? 0 : lightboxIndex + 1);
        }
    };

    return (
        <div style={{ paddingBottom: '0' }}>
            {/* Page Hero */}
            <section style={{ height: '50vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-80px' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--color-warm-white)', padding: '0 5%' }}>
                    <ScrollReveal>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Visual Journey</h4>
                        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)' }}>A Glimpse of PSK Inn</h1>
                    </ScrollReveal>
                </div>
            </section>

            {/* Filter Tabs */}
            <section style={{ backgroundColor: 'var(--color-warm-white)', padding: '4rem 5% 2rem' }}>
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap' }}>
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                onClick={() => setFilter(cat)}
                                style={{
                                    padding: '0.5rem 1.5rem',
                                    borderRadius: '30px',
                                    border: `1px solid ${filter === cat ? 'var(--color-antique-gold)' : 'rgba(44, 36, 22, 0.2)'}`,
                                    backgroundColor: filter === cat ? 'var(--color-antique-gold)' : 'transparent',
                                    color: filter === cat ? 'var(--color-warm-white)' : 'var(--color-deep-charcoal)',
                                    transition: 'var(--transition-fast)'
                                }}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </div>
            </section>

            {/* Masonry Grid */}
            <section style={{ padding: '2rem 5% 6rem' }}>
                <div className="container">
                    <motion.div layout style={{
                        columnCount: 3,
                        columnGap: '1.5rem',
                        '@media (max-width: 900px)': { columnCount: 2 },
                        '@media (max-width: 600px)': { columnCount: 1 }
                    }}
                        className="masonry-grid"
                    >
                        <AnimatePresence>
                            {filteredImages.map((img, index) => (
                                <motion.div
                                    key={img.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                    transition={{ duration: 0.4 }}
                                    style={{ marginBottom: '1.5rem', breakInside: 'avoid', position: 'relative', overflow: 'hidden', borderRadius: '4px', cursor: 'none' }}
                                    onClick={() => setLightboxIndex(index)}
                                    className="gallery-item-hover"
                                >
                                    <img src={img.src} alt="Gallery" style={{ width: '100%', display: 'block' }} />
                                    <div className="overlay" style={{
                                        position: 'absolute', top: 0, left: 0, width: '100%', height: '100%',
                                        backgroundColor: 'rgba(184, 146, 74, 0.4)',
                                        opacity: 0, transition: 'opacity 0.3s ease',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center'
                                    }}>
                                        <div style={{ backgroundColor: 'var(--color-warm-white)', color: 'var(--color-antique-gold)', padding: '1rem', borderRadius: '50%', transform: 'scale(0.8)', transition: 'transform 0.3s ease' }} className="zoom-icon">
                                            <ZoomIn size={24} />
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            <style>{`
        .masonry-grid {
          column-count: 3;
          column-gap: 1.5rem;
        }
        @media (max-width: 992px) { .masonry-grid { column-count: 2; } }
        @media (max-width: 576px) { .masonry-grid { column-count: 1; } }
        
        .gallery-item-hover:hover .overlay { opacity: 1 !important; }
        .gallery-item-hover:hover .zoom-icon { transform: scale(1) !important; }
      `}</style>

            {/* Lightbox */}
            <AnimatePresence>
                {lightboxIndex !== null && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed', top: 0, left: 0, width: '100%', height: '100%',
                            backgroundColor: 'rgba(44, 36, 22, 0.95)', zIndex: 9999,
                            display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'none'
                        }}
                        onClick={() => setLightboxIndex(null)}
                    >
                        <button style={{ position: 'absolute', top: '2rem', right: '2rem', color: 'var(--color-warm-white)', padding: '1rem' }} onClick={() => setLightboxIndex(null)}>
                            <X size={32} />
                        </button>
                        <button style={{ position: 'absolute', top: '50%', left: '2rem', transform: 'translateY(-50%)', color: 'var(--color-warm-white)', padding: '1rem', fontSize: '2rem' }} onClick={prevImage}>
                            &#10094;
                        </button>
                        <button style={{ position: 'absolute', top: '50%', right: '2rem', transform: 'translateY(-50%)', color: 'var(--color-warm-white)', padding: '1rem', fontSize: '2rem' }} onClick={nextImage}>
                            &#10095;
                        </button>
                        <motion.img
                            key={lightboxIndex}
                            src={filteredImages[lightboxIndex].src}
                            alt="Lightbox"
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ type: 'spring', damping: 20 }}
                            style={{ maxHeight: '85vh', maxWidth: '85vw', objectFit: 'contain', borderRadius: '4px', boxShadow: '0 30px 60px rgba(0,0,0,0.5)' }}
                            onClick={(e) => e.stopPropagation()}
                        />
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Video Section */}
            <section className="section-padding" style={{ backgroundColor: 'var(--color-soft-cream)' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <ScrollReveal>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Experience</h4>
                        <h2 style={{ fontSize: '3rem', marginBottom: '4rem' }}>A Walkthrough</h2>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2}>
                        <div style={{ position: 'relative', width: '100%', maxWidth: '900px', margin: '0 auto', aspectRatio: '16/9', backgroundColor: 'var(--color-deep-charcoal)', border: '1rem solid var(--color-warm-white)', borderRadius: '8px', boxShadow: '0 30px 60px rgba(0,0,0,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                            <img src="https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80" alt="Video Cover" style={{ position: 'absolute', width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }} />
                            <div style={{ width: '80px', height: '80px', backgroundColor: 'var(--color-antique-gold)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--color-warm-white)', position: 'relative', zIndex: 10, transition: 'transform 0.3s ease' }} className="play-button" onMouseEnter={(e) => e.currentTarget.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.currentTarget.style.transform = 'scale(1)'}>
                                <Play size={32} style={{ marginLeft: '4px' }} />
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* CTA Strip */}
            <section style={{ padding: '6rem 5%', backgroundColor: 'var(--color-deep-charcoal)', textAlign: 'center', color: 'var(--color-warm-white)' }}>
                <ScrollReveal>
                    <div className="container">
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '2rem', color: 'var(--color-warm-white)' }}>Love what you see? Come experience it.</h2>
                        <button className="btn-primary" style={{ backgroundColor: 'var(--color-antique-gold)', color: 'var(--color-warm-white)' }}>
                            Book Your Stay Now
                        </button>
                    </div>
                </ScrollReveal>
            </section>
        </div>
    );
}
