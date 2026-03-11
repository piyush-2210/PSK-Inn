import { motion } from 'framer-motion';
import { CheckCircle2, ChevronRight } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';
import CountUp from '../components/CountUp';

export default function Banquet() {
    const features = [
        "Up to 500 Guests Capacity",
        "Customizable Seating Arrangements",
        "State-of-the-Art AV Equipment",
        "Gourmet Catering Options",
        "Dedicated Event Planner",
        "Ample Valet Parking",
        "Elegant Floral & Décor Setup",
        "High-Speed Wi-Fi Access"
    ];

    const packages = [
        { name: "Silver Elegance", price: "Starts at $50/p", features: ["Standard Buffet", "Basic Décor Setup", "4 Hours Venue Access", "PA System"] },
        { name: "Gold Prestige", price: "Starts at $85/p", features: ["Premium Buffet & Live Counters", "Upgraded Floral Décor", "6 Hours Venue Access", "DJ & Dance Floor Setup", "Welcome Drinks"] },
        { name: "Platinum Grandeur", price: "Starts at $130/p", features: ["Gourmet Plated Dinner", "Customized Theme Décor", "Full Day Venue Access", "Live Band Setup", "Dedicated VIP Lounge", "Complimentary Suite for Host"] }
    ];

    return (
        <div>
            {/* Page Hero */}
            <section style={{ height: '70vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-80px' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--color-warm-white)', padding: '0 5%' }}>
                    <ScrollReveal>
                        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 5rem)', marginBottom: '1rem' }}>Celebrate in Style</h1>
                        <p style={{ fontSize: '1.2rem', maxWidth: '600px', margin: '0 auto', opacity: 0.9 }}>
                            Crafting unforgettable moments in the most spectacular settings.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Intro */}
            <section className="section-padding text-center">
                <ScrollReveal>
                    <div className="container" style={{ maxWidth: '800px' }}>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>The Grand Venue</h4>
                        <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>Where Every Detail Matters</h2>
                        <p style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.8 }}>
                            At PSK Inn, we understand that an event is more than a gathering; it’s a milestone. Our exquisite banquet hall is a canvas for your grandest visions, blending architectural beauty with unparalleled service to ensure your special day is flawless.
                        </p>
                    </div>
                </ScrollReveal>
            </section>

            {/* Venue Features Split */}
            <section style={{ backgroundColor: 'var(--color-soft-cream)' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))' }}>
                    <div style={{ minHeight: '500px', backgroundImage: 'url("https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center' }} />
                    <div style={{ padding: '6rem 10%', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                        <ScrollReveal>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '2rem' }}>Venue Capabilities</h2>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem', gapX: '2rem' }}>
                                {features.map((feature, i) => (
                                    <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '0.8rem' }}>
                                        <CheckCircle2 style={{ color: 'var(--color-antique-gold)', flexShrink: 0, marginTop: '2px' }} size={20} />
                                        <span style={{ opacity: 0.8, lineHeight: 1.4 }}>{feature}</span>
                                    </div>
                                ))}
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Stats */}
            <section style={{ padding: '5rem 5%', borderBottom: '1px solid rgba(44,36,22,0.1)' }}>
                <div className="container" style={{ display: 'flex', justifyContent: 'space-around', flexWrap: 'wrap', gap: '3rem' }}>
                    {[
                        { label: 'Events Hosted', value: 850 },
                        { label: 'Max Capacity', value: 500 },
                        { label: 'Catering Options', value: 45 },
                        { label: 'Years Experience', value: 20 }
                    ].map((stat, i) => (
                        <ScrollReveal key={i} delay={i * 0.1}>
                            <div style={{ textAlign: 'center' }}>
                                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '3.5rem', color: 'var(--color-antique-gold)', marginBottom: '0.5rem', lineHeight: 1 }}>
                                    <CountUp end={stat.value} />+
                                </div>
                                <div style={{ textTransform: 'uppercase', letterSpacing: '0.1em', fontSize: '0.85rem' }}>{stat.label}</div>
                            </div>
                        </ScrollReveal>
                    ))}
                </div>
            </section>

            {/* Packages */}
            <section className="section-padding">
                <div className="container">
                    <ScrollReveal>
                        <div className="text-center" style={{ marginBottom: '4rem' }}>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Tailored For You</h4>
                            <h2 style={{ fontSize: '3rem' }}>Event Packages</h2>
                        </div>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', alignItems: 'center' }}>
                        {packages.map((pkg, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{
                                    backgroundColor: i === 1 ? 'var(--color-deep-charcoal)' : 'var(--color-soft-cream)',
                                    color: i === 1 ? 'var(--color-warm-white)' : 'var(--color-deep-charcoal)',
                                    padding: '3rem 2rem',
                                    borderRadius: '8px',
                                    transform: i === 1 ? 'scale(1.05)' : 'scale(1)',
                                    boxShadow: i === 1 ? '0 30px 60px rgba(0,0,0,0.2)' : 'none',
                                    zIndex: i === 1 ? 2 : 1,
                                    position: 'relative'
                                }}>
                                    {i === 1 && <div style={{ position: 'absolute', top: 0, left: '50%', transform: 'translate(-50%, -50%)', backgroundColor: 'var(--color-antique-gold)', color: 'var(--color-warm-white)', padding: '0.5rem 1.5rem', borderRadius: '30px', fontSize: '0.8rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>Most Popular</div>}
                                    <h3 style={{ fontSize: '2rem', marginBottom: '0.5rem', textAlign: 'center' }}>{pkg.name}</h3>
                                    <div style={{ color: 'var(--color-antique-gold)', fontSize: '1.2rem', fontWeight: 600, textAlign: 'center', marginBottom: '2rem' }}>{pkg.price}</div>
                                    <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginBottom: '3rem' }}>
                                        {pkg.features.map((f, idx) => (
                                            <li key={idx} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                                <ChevronRight size={16} style={{ color: 'var(--color-antique-gold)' }} />
                                                <span style={{ opacity: 0.9 }}>{f}</span>
                                            </li>
                                        ))}
                                    </ul>
                                    <button className={i === 1 ? "btn-primary" : "btn-secondary"} style={{ width: '100%', borderColor: i !== 1 ? 'var(--color-deep-charcoal)' : 'none', color: i !== 1 ? 'var(--color-deep-charcoal)' : 'white' }}>Enquire Now</button>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>



            {/* Enquiry Form */}
            <section style={{ backgroundColor: 'var(--color-soft-cream)', padding: '6rem 5%' }}>
                <div className="container" style={{ maxWidth: '800px' }}>
                    <ScrollReveal>
                        <div style={{ backgroundColor: 'var(--color-warm-white)', padding: '4rem', borderRadius: '8px', boxShadow: '0 20px 40px rgba(0,0,0,0.05)' }}>
                            <div className="text-center" style={{ marginBottom: '3rem' }}>
                                <h2 style={{ fontSize: '2.5rem' }}>Plan Your Event</h2>
                                <p style={{ opacity: 0.8, marginTop: '1rem' }}>Get in touch with our event planners to discuss your requirements.</p>
                            </div>

                            <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }} onSubmit={(e) => e.preventDefault()}>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                                    <input type="text" placeholder="Full Name" style={inputStyle} />
                                    <input type="email" placeholder="Email Address" style={inputStyle} />
                                </div>
                                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '1.5rem' }}>
                                    <select style={inputStyle}>
                                        <option value="">Event Type</option>
                                        <option value="wedding">Wedding</option>
                                        <option value="corporate">Corporate</option>
                                        <option value="birthday">Birthday</option>
                                    </select>
                                    <input type="date" style={inputStyle} />
                                    <input type="number" placeholder="Guest Count" style={inputStyle} />
                                </div>
                                <textarea placeholder="Tell us about your event details..." rows="4" style={{ ...inputStyle, resize: 'none' }}></textarea>
                                <button type="submit" className="btn-primary" style={{ width: '100%', marginTop: '1rem' }}>Submit Enquiry</button>
                            </form>
                        </div>
                    </ScrollReveal>
                </div>
            </section>
        </div>
    );
}

const inputStyle = {
    padding: '1rem 1.5rem',
    border: '1px solid rgba(44,36,22,0.2)',
    backgroundColor: 'transparent',
    fontFamily: 'var(--font-body)',
    fontSize: '1rem',
    color: 'var(--color-deep-charcoal)',
    outline: 'none',
    width: '100%'
};
