import { Link } from 'react-router-dom';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Bed, CalendarDays, Award, Users, ArrowRight, Star } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import CountUp from '../components/CountUp';
import { useRef, useState } from 'react';

export default function Home() {
    const heroRef = useRef(null);
    const { scrollYProgress } = useScroll({
        target: heroRef,
        offset: ["start start", "end start"]
    });
    const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
    const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);

    const [notification, setNotification] = useState(null);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 4000);
    };

    const stats = [
        { icon: <Bed size={32} />, label: "Luxury Rooms", value: 45 },
        { icon: <CalendarDays size={32} />, label: "Events Hosted", value: 500 },
        { icon: <Award size={32} />, label: "Years of Service", value: 15 },
        { icon: <Users size={32} />, label: "Happy Guests", value: 12000 },
    ];

    const rooms = [
        { name: "Deluxe Room", image: "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80", price: "Rs. 5000" },
        { name: "Premium Suite", image: "https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80", price: "Rs. 7000" },
        { name: "Family Suite", image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80", price: "Rs. 9000" },
    ];

    const testimonials = [
        { text: "An absolutely stunning experience. The attention to detail is unmatched, and the staff made sure every moment of our stay was perfect.", name: "Eleanor Richards", role: "Leisure Guest" },
        { text: "We hosted our corporate retreat at PSK Inn, and it exceeded every expectation. The banquet facilities and catering were simply world-class.", name: "Michael Chang", role: "Event Organizer" },
        { text: "The most beautiful wedding venue we could have asked for. Everything was flawless from start to finish.", name: "Sarah & John", role: "Newlyweds" },
    ];

    const instagramImages = [
        "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1522798514-97ceb8c4f1c8?auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=300&q=80",
        "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&w=300&q=80",
    ];

    return (
        <>
            {/* Hero Section */}
            <section ref={heroRef} style={{ position: 'relative', height: '100vh', overflow: 'hidden', marginTop: '-80px' }}>
                <motion.div
                    style={{
                        position: 'absolute', top: 0, left: 0, width: '100%', height: '120%',
                        backgroundImage: 'url("/psk_inn_hero.png")',
                        backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.5)',
                        y, opacity
                    }}
                />
                <div style={{ position: 'relative', zIndex: 10, height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', textAlign: 'center', color: 'var(--color-warm-white)', padding: '0 5%' }}>
                    <motion.div
                        initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.2 }}
                    >
                        <h1 style={{ fontSize: 'clamp(3rem, 6vw, 5.5rem)', marginBottom: '1.5rem', textShadow: '2px 4px 8px rgba(0,0,0,0.8)', color: 'var(--color-warm-white)' }}>
                            Where Elegance <br />
                            <span style={{ color: 'var(--color-antique-gold)', textShadow: '2px 4px 8px rgba(0,0,0,0.8)' }}>Meets Celebration</span>
                        </h1>
                        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto 3rem', opacity: 1, textShadow: '1px 2px 4px rgba(0,0,0,0.8)', color: 'var(--color-warm-white)' }}>
                            Discover a sanctuary of luxury at PSK Inn. Experience impeccable service, stunning rooms, and unforgettable events.
                        </p>
                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <Link to="/rooms" className="btn-primary">Explore Rooms</Link>
                            <Link to="/banquet" className="btn-secondary" style={{ borderColor: 'var(--color-warm-white)', color: 'var(--color-warm-white)' }}
                                onMouseEnter={(e) => { e.target.style.backgroundColor = 'var(--color-warm-white)'; e.target.style.color = 'var(--color-deep-charcoal)'; }}
                                onMouseLeave={(e) => { e.target.style.backgroundColor = 'transparent'; e.target.style.color = 'var(--color-warm-white)'; }}
                            >
                                Book a Banquet
                            </Link>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Stats Strip */}
            <section style={{ backgroundColor: 'var(--color-soft-cream)', padding: '4rem 5%', position: 'relative', zIndex: 20, marginTop: '-2rem', display: 'flex', justifyContent: 'center' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem', width: '100%' }}>
                    {stats.map((stat, i) => (
                        <ScrollReveal key={i} delay={i * 0.1}>
                            <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ color: 'var(--color-antique-gold)' }}>{stat.icon}</div>
                                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3rem', color: 'var(--color-antique-gold)', lineHeight: 1 }}>
                                    <CountUp end={stat.value} />+
                                </div>
                                <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.8rem', fontWeight: 500 }}>{stat.label}</div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </section>

            {/* About Snapshot */}
            <section className="section-padding">
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <ScrollReveal>
                        <div style={{ position: 'relative', padding: '2rem 0 0 2rem' }}>
                            <div style={{ position: 'absolute', top: 0, left: 0, width: '80%', height: '80%', border: '2px solid var(--color-antique-gold)', zIndex: 1 }} />
                            <img
                                src="https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80"
                                alt="PSK Inn Lifestyle"
                                style={{ width: '100%', height: '500px', objectFit: 'cover', position: 'relative', zIndex: 2, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            />
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2}>
                        <div>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Our Story</h4>
                            <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>A Legacy of Luxury & Warmth</h2>
                            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '1.5rem', opacity: 0.8 }}>
                                Founded with a vision to redefine hospitality, PSK Inn blends classic architectural grace with modern comforts. We believe that every stay should be an experience and every event should be a masterpiece.
                            </p>
                            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '3rem', opacity: 0.8 }}>
                                Whether you're seeking a tranquil retreat or planning the celebration of a lifetime, our dedicated team ensures absolute perfection in every detail.
                            </p>
                            <Link to="/about" className="btn-secondary" style={{ color: 'var(--color-deep-charcoal)', borderColor: 'var(--color-deep-charcoal)' }}>Learn More</Link>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Rooms Preview */}
            <section className="section-padding" style={{ backgroundColor: 'var(--color-soft-cream)' }}>
                <div className="container">
                    <ScrollReveal>
                        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Accommodations</h4>
                            <h2 style={{ fontSize: '3rem' }}>Rooms & Suites</h2>
                        </div>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '3rem' }}>
                        {rooms.map((room, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div className="card-hover" style={{ backgroundColor: 'var(--color-warm-white)', borderRadius: '4px', overflow: 'hidden' }}>
                                    <div style={{ height: '300px', overflow: 'hidden' }}>
                                        <img src={room.image} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'} />
                                    </div>
                                    <div style={{ padding: '2rem', textAlign: 'center' }}>
                                        <h3 style={{ fontSize: '1.8rem', marginBottom: '0.5rem' }}>{room.name}</h3>
                                        <p style={{ color: 'var(--color-antique-gold)', fontWeight: 600, marginBottom: '1.5rem' }}>From {room.price} / night</p>
                                        <Link to="/rooms" className="text-gold" style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem', fontWeight: 600, display: 'inline-flex', alignItems: 'center', gap: '0.5rem' }}>
                                            Discover More <ArrowRight size={16} />
                                        </Link>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>

                    <div style={{ textAlign: 'center', marginTop: '4rem' }}>
                        <ScrollReveal delay={0.3}>
                            <Link to="/rooms" className="btn-primary">View All Rooms</Link>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Banquet Teaser */}
            <section style={{ position: 'relative', height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', backgroundAttachment: 'fixed', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--color-warm-white)', padding: '0 5%' }}>
                    <ScrollReveal>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Celebrate With Us</h4>
                        <h2 style={{ fontSize: 'clamp(2.5rem, 4vw, 4rem)', marginBottom: '2rem', maxWidth: '800px', margin: '0 auto 2rem' }}>Exclusive Event Spaces for Grand Celebrations</h2>
                        <Link to="/banquet" className="btn-primary">Discover Banquets</Link>
                    </ScrollReveal>
                </div>
            </section>

            {/* Dining Highlight */}
            <section className="section-padding" style={{ marginBottom: '4rem' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <ScrollReveal order={2}>
                        <div>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Fine Dining</h4>
                            <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Culinary Excellence</h2>
                            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', opacity: 0.8 }}>
                                Indulge your senses with our globally inspired, locally sourced menus. From dawn to dusk, our master chefs curate experiences that tantalize the palate and warm the soul.
                            </p>
                            <button
                                onClick={() => showNotification("Our exclusive fine dining menu will be available here soon!", "success")}
                                className="btn-secondary"
                                style={{ color: 'var(--color-deep-charcoal)', borderColor: 'var(--color-deep-charcoal)', background: 'transparent', cursor: 'pointer' }}
                            >
                                View Menu
                            </button>
                        </div>
                    </ScrollReveal>
                    <div style={{ position: 'relative', height: '600px' }} className="dining-images">
                        <ScrollReveal delay={0.2} style={{ position: 'absolute', top: 0, right: 0, width: '70%', height: '60%', zIndex: 2 }}>
                            <img src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?auto=format&fit=crop&q=80" alt="Fine Dining" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
                        </ScrollReveal>
                        <ScrollReveal delay={0.4} style={{ position: 'absolute', bottom: 0, left: 0, width: '60%', height: '50%', zIndex: 3 }}>
                            <img src="https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?auto=format&fit=crop&q=80" alt="Chef's Special" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: '4px', border: '8px solid var(--color-warm-white)', boxShadow: '0 20px 40px rgba(0,0,0,0.15)' }} />
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="section-padding" style={{ backgroundColor: 'var(--color-soft-cream)', paddingTop: '8rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <ScrollReveal>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Guest Stories</h4>
                        <h2 style={{ fontSize: '3rem', marginBottom: '4rem' }}>What They Say</h2>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {testimonials.map((test, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{ padding: '3rem 2rem', backgroundColor: 'var(--color-warm-white)', borderRadius: '4px', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', boxShadow: '0 10px 30px rgba(0,0,0,0.05)' }}>
                                    <div style={{ display: 'flex', gap: '0.2rem', color: 'var(--color-antique-gold)', marginBottom: '1.5rem' }}>
                                        {[...Array(5)].map((_, idx) => <Star key={idx} size={16} fill="currentColor" />)}
                                    </div>
                                    <p style={{ fontSize: '1.1rem', fontStyle: 'italic', opacity: 0.8, marginBottom: '2rem', flexGrow: 1, lineHeight: 1.8 }}>
                                        "{test.text}"
                                    </p>
                                    <div>
                                        <h5 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.2rem', marginBottom: '0.2rem' }}>{test.name}</h5>
                                        <p style={{ fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em', opacity: 0.6 }}>{test.role}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Instagram/Gallery Strip */}
            <section style={{ overflow: 'hidden', padding: '0', display: 'flex', width: '100%' }}>
                <motion.div
                    animate={{ x: ["0%", "-50%"] }}
                    transition={{ repeat: Infinity, ease: "linear", duration: 25 }}
                    style={{ display: 'flex', width: '200%' }}
                >
                    {[...instagramImages, ...instagramImages].map((img, i) => (
                        <div key={i} style={{ width: '16.666vw', height: '16.666vw', minWidth: '200px', minHeight: '200px', flexShrink: 0, position: 'relative', overflow: 'hidden' }} className="group">
                            <img src={img} alt="Gallery item" style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.1)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'} />
                            <div style={{ position: 'absolute', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(184, 146, 74, 0.4)', opacity: 0, transition: 'opacity 0.3s ease', display: 'flex', alignItems: 'center', justifyContent: 'center' }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0}>
                                <Link to="/gallery" className="text-gold" style={{ color: 'white', border: '1px solid white', padding: '0.5rem 1rem', borderRadius: '4px' }}>View</Link>
                            </div>
                        </div>
                    ))}
                </motion.div>
            </section>

            {/* Final CTA Banner */}
            <section style={{ padding: '6rem 5%', background: 'linear-gradient(135deg, var(--color-soft-cream) 0%, var(--color-dusty-rose) 100%)', textAlign: 'center' }}>
                <ScrollReveal>
                    <div className="container">
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1.5rem', color: 'var(--color-deep-charcoal)' }}>Ready to make memories?</h2>
                        <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                            Book your stay today and experience the unparalleled luxury of PSK Inn.
                        </p>
                        <Link to="/rooms" className="btn-primary" style={{ backgroundColor: 'var(--color-deep-charcoal)', color: 'var(--color-warm-white)' }}>
                            Reserve Your Experience
                        </Link>
                    </div>
                </ScrollReveal>
            </section>

            {/* Notification Toast */}
            <AnimatePresence>
                {notification && (
                    <motion.div
                        initial={{ opacity: 0, y: 50 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 50, transition: { duration: 0.2 } }}
                        style={{
                            position: 'fixed',
                            bottom: '2rem',
                            right: '2rem',
                            backgroundColor: notification.type === 'error' ? '#e74c3c' : 'var(--color-antique-gold)',
                            color: 'var(--color-warm-white)',
                            padding: '1rem 1.5rem',
                            borderRadius: '8px',
                            boxShadow: '0 10px 30px rgba(0,0,0,0.15)',
                            zIndex: 1000,
                            maxWidth: '400px',
                            fontFamily: 'var(--font-body)',
                            fontWeight: 500,
                            display: 'flex',
                            alignItems: 'center',
                            borderLeft: notification.type === 'error' ? '6px solid #c0392b' : '6px solid #8e6c38'
                        }}
                    >
                        {notification.message}
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
