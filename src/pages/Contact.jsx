import { motion } from 'framer-motion';
import { MapPin, Phone, Mail, Clock, Instagram, Facebook, MessageCircle } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function Contact() {
    const infoCards = [
        { icon: <MapPin size={32} />, title: "Address", desc: "Hotel Psk Inn, GT Rd, opp. Raymond Showroom\nAlkapuri Phase 1, Mughalsarai, UP 232101" },
        { icon: <Phone size={32} />, title: "Contact", desc: "+91 75650 00621\npskinnhotel@gmail.com" },
        { icon: <Clock size={32} />, title: "Working Hours", desc: "Front Desk: 24/7\nManagement: 9AM - 6PM" }
    ];

    const transportGuides = [
        { icon: "🚗", title: "By Car", desc: "Located on GT Road, opposite Raymond Showroom in Alkapuri Phase 1. Valet parking available for all guests." },
        { icon: "🚆", title: "By Train", desc: "Just 2 km (approx. 5-10 mins) from Pt. Deen Dayal Upadhyaya Junction (formerly Mughalsarai Junction)." },
        { icon: "✈️", title: "By Air", desc: "The nearest airport is Lal Bahadur Shastri International Airport in Varanasi, approximately a 60-minute drive away." }
    ];

    return (
        <div>
            {/* Page Hero */}
            <section style={{ height: '50vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-80px' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--color-warm-white)', padding: '0 5%' }}>
                    <ScrollReveal>
                        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>Get in Touch</h1>
                        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.8 }}>
                            We're here to assist you with reservations, event planning, and any special requests to make your stay extraordinary.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Info Strip */}
            <section style={{ padding: '0 5%', position: 'relative', zIndex: 20, marginTop: '-5rem', display: 'flex', justifyContent: 'center' }}>
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', width: '100%' }}>
                    {infoCards.map((card, i) => (
                        <ScrollReveal key={i} delay={i * 0.1}>
                            <div style={{ backgroundColor: 'var(--color-warm-white)', padding: '3rem 2rem', textAlign: 'center', borderRadius: '4px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)', height: '100%', display: 'flex', flexDirection: 'column', alignItems: 'center', borderTop: '4px solid var(--color-antique-gold)' }}>
                                <div style={{ color: 'var(--color-antique-gold)', marginBottom: '1.5rem' }}>{card.icon}</div>
                                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>{card.title}</h3>
                                <p style={{ opacity: 0.8, whiteSpace: 'pre-line', lineHeight: 1.6 }}>{card.desc}</p>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </section>

            {/* Form & Map Split */}
            <section className="section-padding">
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem' }}>

                    <ScrollReveal>
                        <div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>Send Us a Message</h2>
                            <p style={{ opacity: 0.8, marginBottom: '3rem' }}>Whether you have a question about our facilities, pricing, or availability, our team is ready to answer all your questions.</p>

                            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <input type="text" placeholder="First Name" style={inputStyle} />
                                    <input type="text" placeholder="Last Name" style={inputStyle} />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                    <input type="email" placeholder="Email Address" style={inputStyle} />
                                    <input type="tel" placeholder="Phone Number" style={inputStyle} />
                                </div>
                                <input type="text" placeholder="Subject" style={inputStyle} />
                                <textarea placeholder="Your Message..." rows="6" style={{ ...inputStyle, resize: 'none' }}></textarea>
                                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Send Message</button>
                            </form>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={0.2} style={{ height: '100%', minHeight: '500px' }}>
                        <div style={{ width: '100%', height: '100%', backgroundColor: '#eaeaea', borderRadius: '8px', overflow: 'hidden', position: 'relative' }}>
                            <iframe
                                src="https://maps.google.com/maps?q=Hotel%20Psk%20Inn%20A%20Boutique%20Hotel,%20GT%20Rd,%20Mughalsarai,%20Uttar%20Pradesh%20232101&t=&z=15&ie=UTF8&iwloc=&output=embed"
                                width="100%" height="100%" style={{ border: 0 }} allowFullScreen="" loading="lazy" title="Google Map"
                            ></iframe>
                        </div>
                    </ScrollReveal>

                </div>
            </section>

            {/* Directions */}
            <section style={{ backgroundColor: 'var(--color-soft-cream)', padding: '6rem 5%' }}>
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h2 style={{ fontSize: '3rem' }}>How to Reach Us</h2>
                        </div>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '3rem' }}>
                        {transportGuides.map((guide, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{ backgroundColor: 'var(--color-warm-white)', padding: '3rem', borderRadius: '4px', height: '100%' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>{guide.icon}</div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>{guide.title}</h3>
                                    <p style={{ opacity: 0.8, lineHeight: 1.8 }}>{guide.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Quick Booking Banner */}
            <section style={{ padding: '6rem 5%', backgroundColor: 'var(--color-antique-gold)', color: 'var(--color-warm-white)', textAlign: 'center' }}>
                <ScrollReveal>
                    <div className="container">
                        <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem', color: 'var(--color-warm-white)' }}>Skip the wait — book directly.</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '3rem', opacity: 0.9 }}>
                            Experience the finest hospitality. Call us now or seamlessly book online.
                        </p>
                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', flexWrap: 'wrap' }}>
                            <button className="btn-secondary" style={{ borderColor: 'var(--color-warm-white)', color: 'var(--color-warm-white)' }}>
                                Call +91 75650 00621
                            </button>
                            <button className="btn-primary" style={{ backgroundColor: 'var(--color-warm-white)', color: 'var(--color-antique-gold)' }}>
                                Book Online
                            </button>
                        </div>

                        <div style={{ display: 'flex', gap: '1.5rem', justifyContent: 'center', marginTop: '4rem' }}>
                            <SocialLink href="https://www.instagram.com/hotelpskinn/"><Instagram size={28} /></SocialLink>
                            <SocialLink href="https://www.facebook.com/hotelpskinn/"><Facebook size={28} /></SocialLink>
                            <SocialLink href="#"><MessageCircle size={28} /></SocialLink>
                        </div>
                    </div>
                </ScrollReveal>
            </section>
        </div>
    );
}

const inputStyle = {
    padding: '1rem 1.5rem',
    border: '1px solid rgba(44,36,22,0.2)',
    backgroundColor: 'var(--color-warm-white)',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    color: 'var(--color-deep-charcoal)',
    outline: 'none',
    width: '100%'
};

function SocialLink({ children, href }) {
    return (
        <a href={href} style={{ color: 'var(--color-warm-white)', opacity: 0.8, transition: 'var(--transition-fast)' }} onMouseEnter={(e) => e.currentTarget.style.opacity = 1} onMouseLeave={(e) => e.currentTarget.style.opacity = 0.8}>
            {children}
        </a>
    );
}
