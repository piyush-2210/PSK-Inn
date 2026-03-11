import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Wifi, Tv, Coffee, Wind, Bath, ArrowRight, Calendar } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function Rooms() {
    const [filter, setFilter] = useState('All');
    const [notification, setNotification] = useState(null);

    const showNotification = (message, type = 'success') => {
        setNotification({ message, type });
        setTimeout(() => setNotification(null), 4000);
    };

    const categories = ['All', 'Deluxe', 'Premium', 'Family'];

    const allRooms = [
        { id: 1, type: 'Deluxe', name: 'Deluxe Room', desc: 'A perfect blend of comfort and style with city views.', price: 5000, size: '320 sq ft', guests: 2, image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80' },
        { id: 2, type: 'Premium', name: 'Premium Suite', desc: 'Spacious suite featuring a separate living area.', price: 7000, size: '550 sq ft', guests: 3, image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&q=80' },
        { id: 3, type: 'Family', name: 'Family Suite', desc: 'The pinnacle of luxury with panoramic views.', price: 9000, size: '800 sq ft', guests: 4, image: 'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80' },
    ];

    const filteredRooms = filter === 'All' ? allRooms : allRooms.filter(r => r.type === filter);

    const amenities = [
        { icon: <Wifi />, name: "High-Speed Wi-Fi" },
        { icon: <Wind />, name: "Climate Control" },
        { icon: <Tv />, name: "Smart TV" },
        { icon: <Coffee />, name: "Minibar & Coffee" },
        { icon: <Bath />, name: "Luxury Bath Amenities" },
    ];

    return (
        <div style={{ paddingBottom: '5rem' }}>
            {/* Page Hero */}
            <section style={{ height: '60vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-80px' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--color-warm-white)' }}>
                    <ScrollReveal>
                        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>Rooms & Suites</h1>
                        <p style={{ fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Home / Rooms</p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Booking Strip */}
            <section style={{ backgroundColor: 'var(--color-antique-gold)', color: 'var(--color-warm-white)', padding: '2rem 5%', position: 'relative', zIndex: 20, marginTop: '-2rem' }}>
                <div className="container" style={{ display: 'flex', flexWrap: 'wrap', gap: '2rem', alignItems: 'center', justifyContent: 'center' }}>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.8rem', marginRight: 'auto' }}>Find your perfect room.</div>
                    <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.2)', padding: '0.5rem 1rem', borderRadius: '4px' }}>
                            <Calendar size={18} />
                            <input
                                type="date"
                                aria-label="Check In Date"
                                id="checkInDate"
                                style={{ background: 'transparent', border: 'none', color: 'var(--color-warm-white)', outline: 'none', fontFamily: 'inherit', fontSize: '0.9rem' }}
                            />
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: 'rgba(255,255,255,0.2)', padding: '0.5rem 1rem', borderRadius: '4px' }}>
                            <Calendar size={18} />
                            <input
                                type="date"
                                aria-label="Check Out Date"
                                id="checkOutDate"
                                style={{ background: 'transparent', border: 'none', color: 'var(--color-warm-white)', outline: 'none', fontFamily: 'inherit', fontSize: '0.9rem' }}
                            />
                        </div>
                        <button
                            className="btn-secondary"
                            style={{ borderColor: 'var(--color-warm-white)', color: 'var(--color-warm-white)', padding: '0.5rem 1.5rem' }}
                            onClick={() => {
                                const checkIn = document.getElementById('checkInDate').value;
                                const checkOut = document.getElementById('checkOutDate').value;
                                if (!checkIn || !checkOut) {
                                    showNotification("Please select both Check In and Check Out dates.", "error");
                                } else {
                                    showNotification(`Great news! Rooms are available from ${checkIn} to ${checkOut}. Please browse our suites below.`, "success");
                                }
                            }}
                        >
                            Check Availability
                        </button>
                    </div>
                </div>
            </section>

            {/* Filter & Grid */}
            <section className="section-padding">
                <div className="container">
                    <div style={{ display: 'flex', justifyContent: 'center', gap: '1rem', flexWrap: 'wrap', marginBottom: '4rem' }}>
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

                    <motion.div layout style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '3rem' }}>
                        <AnimatePresence>
                            {filteredRooms.map((room) => (
                                <motion.div
                                    key={room.id}
                                    layout
                                    initial={{ opacity: 0, scale: 0.9 }}
                                    animate={{ opacity: 1, scale: 1 }}
                                    exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                                    transition={{ duration: 0.4 }}
                                    className="card-hover"
                                    style={{ backgroundColor: 'var(--color-warm-white)', borderRadius: '4px', overflow: 'hidden', border: '1px solid rgba(184, 146, 74, 0.1)' }}
                                >
                                    <div style={{ height: '250px', overflow: 'hidden', position: 'relative' }}>
                                        <img src={room.image} alt={room.name} style={{ width: '100%', height: '100%', objectFit: 'cover', transition: 'transform 0.5s ease' }} onMouseEnter={(e) => e.target.style.transform = 'scale(1.05)'} onMouseLeave={(e) => e.target.style.transform = 'scale(1)'} />
                                        <div style={{ position: 'absolute', top: '1rem', right: '1rem', backgroundColor: 'var(--color-antique-gold)', color: 'var(--color-warm-white)', padding: '0.3rem 0.8rem', fontSize: '0.8rem', fontWeight: 600 }}>
                                            Rs. {room.price} / night
                                        </div>
                                    </div>
                                    <div style={{ padding: '2rem' }}>
                                        <div style={{ display: 'flex', gap: '1rem', marginBottom: '1rem', fontSize: '0.85rem', opacity: 0.7, textTransform: 'uppercase', letterSpacing: '0.05em' }}>
                                            <span>{room.size}</span>
                                            <span>•</span>
                                            <span>Up to {room.guests} Guests</span>
                                        </div>
                                        <h3 style={{ fontSize: '1.6rem', marginBottom: '1rem' }}>{room.name}</h3>
                                        <p style={{ opacity: 0.8, marginBottom: '1.5rem', lineHeight: 1.6 }}>{room.desc}</p>

                                        <div style={{ display: 'flex', gap: '1rem', color: 'var(--color-antique-gold)', marginBottom: '2rem' }}>
                                            {amenities.slice(0, 4).map((amenity, idx) => (
                                                <div key={idx} title={amenity.name}>{amenity.icon}</div>
                                            ))}
                                        </div>

                                        <button
                                            className="btn-secondary"
                                            style={{ width: '100%' }}
                                            onClick={() => showNotification(`Redirecting to secure booking portal for ${room.name}...`, "success")}
                                        >
                                            Book Now
                                        </button>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                    </motion.div>
                </div>
            </section>

            {/* Global Amenities Setup */}
            <section style={{ backgroundColor: 'var(--color-soft-cream)', padding: '6rem 5%' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <ScrollReveal>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Experience Perfection</h4>
                        <h2 style={{ fontSize: '3rem', marginBottom: '4rem' }}>Signature Amenities</h2>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
                        {[
                            { icon: '🏊‍♂️', name: 'Infinity Pool' },
                            { icon: '💆‍♀️', name: 'Luxury Spa' },
                            { icon: '🏋️‍♂️', name: 'Fitness Center' },
                            { icon: '🍽️', name: '24/7 Room Service' },
                            { icon: '👔', name: 'Valet & Laundry' },
                        ].map((am, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
                                    <div style={{ fontSize: '3rem', color: 'var(--color-antique-gold)' }}>{am.icon}</div>
                                    <h4 style={{ fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>{am.name}</h4>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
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
        </div>
    );
}
