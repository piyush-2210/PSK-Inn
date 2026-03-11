import { motion } from 'framer-motion';
import { Award, Heart, Shield, Star, Coffee, Users } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function About() {
    const values = [
        { icon: <Heart size={32} />, title: 'Passionate Service', desc: 'Our team is dedicated to anticipating your every need with warmth and enthusiasm.' },
        { icon: <Shield size={32} />, title: 'Uncompromising Quality', desc: 'From our linens to our locally sourced ingredients, we never settle for second best.' },
        { icon: <Users size={32} />, title: 'Community Focused', desc: 'We believe in supporting local artisans and reducing our environmental footprint.' },
    ];

    const timeline = [
        { year: '2005', title: 'The Foundation', desc: 'PSK Inn was established with a vision to bring unparalleled luxury to the heart of the city.' },
        { year: '2012', title: 'Grand Expansion', desc: 'Added our iconic Infinity Pool and the state-of-the-art Banquet Hall to host grand celebrations.' },
        { year: '2019', title: 'Award-Winning Service', desc: 'Recognized as the "Best Luxury Hotel" by the National Hospitality Board.' },
        { year: '2024', title: 'A New Era', desc: 'Complete renovation of our premium suites, introducing smart technology without losing our classic charm.' },
    ];

    return (
        <div style={{ paddingBottom: '5rem' }}>
            {/* Page Hero */}
            <section style={{ height: '60vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-80px' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1512918728675-ed5a9ecdebfd?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--color-warm-white)' }}>
                    <ScrollReveal>
                        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>Our Story</h1>
                        <p style={{ fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Home / About Us</p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Introduction */}
            <section className="section-padding">
                <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <ScrollReveal>
                        <div>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Welcome to PSK Inn</h4>
                            <h2 style={{ fontSize: '3rem', marginBottom: '2rem' }}>A Legacy of Elegance and Comfort</h2>
                            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '1.5rem', opacity: 0.8 }}>
                                Nestled in the heart of the heritage district, PSK Inn represents the pinnacle of modern luxury intertwined with classic architectural grace. Since our inception, we have been more than just a place to stay—we are a destination where memories are woven into the very fabric of our establishment.
                            </p>
                            <p style={{ fontSize: '1.1rem', lineHeight: 1.8, marginBottom: '2rem', opacity: 0.8 }}>
                                Whether you are here for a romantic getaway, a vital business conference, or a grand wedding celebration, our impeccable service ensures that your experience is nothing short of extraordinary.
                            </p>
                            <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                <div>
                                    <p style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', margin: 0 }}>Mr. P.S. Kumar</p>
                                    <p style={{ color: 'var(--color-antique-gold)', textTransform: 'uppercase', fontSize: '0.8rem', letterSpacing: '0.1em' }}>Founder & Chairman</p>
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>
                    <ScrollReveal delay={0.2} style={{ position: 'relative' }}>
                        <div style={{ position: 'absolute', top: '-2rem', left: '-2rem', width: '100%', height: '100%', border: '2px solid var(--color-antique-gold)', zIndex: 1 }} />
                        <img
                            src="https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&q=80"
                            alt="Hotel Lobby"
                            style={{ width: '100%', height: '500px', objectFit: 'cover', position: 'relative', zIndex: 2, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                        />
                    </ScrollReveal>
                </div>
            </section>

            {/* Core Values */}
            <section style={{ backgroundColor: 'var(--color-soft-cream)', padding: '6rem 5%' }}>
                <div className="container">
                    <ScrollReveal>
                        <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Our Philosophy</h4>
                            <h2 style={{ fontSize: '3rem' }}>The Principles We Live By</h2>
                        </div>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
                        {values.map((v, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{ backgroundColor: 'var(--color-warm-white)', padding: '3rem 2rem', borderRadius: '4px', textAlign: 'center', height: '100%', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', borderBottom: '3px solid var(--color-antique-gold)' }}>
                                    <div style={{ color: 'var(--color-antique-gold)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>{v.icon}</div>
                                    <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', fontFamily: 'var(--font-heading)' }}>{v.title}</h3>
                                    <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{v.desc}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Timeline */}
            <section className="section-padding">
                <div className="container">
                    <ScrollReveal>
                        <div style={{ textAlign: 'center', marginBottom: '5rem' }}>
                            <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Our Journey</h4>
                            <h2 style={{ fontSize: '3rem' }}>A History of Excellence</h2>
                        </div>
                    </ScrollReveal>

                    <div style={{ maxWidth: '800px', margin: '0 auto', position: 'relative' }}>
                        {/* Vertical Line */}
                        <div style={{ position: 'absolute', top: 0, bottom: 0, left: '50%', width: '2px', backgroundColor: 'rgba(184, 146, 74, 0.3)', transform: 'translateX(-50%)' }} className="timeline-line"></div>

                        {timeline.map((item, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{ display: 'flex', justifyContent: i % 2 === 0 ? 'flex-start' : 'flex-end', width: '100%', marginBottom: '3rem', position: 'relative' }}>

                                    {/* Timeline Dot */}
                                    <div style={{ position: 'absolute', top: '24px', left: '50%', width: '16px', height: '16px', backgroundColor: 'var(--color-antique-gold)', borderRadius: '50%', transform: 'translate(-50%, -50%)', zIndex: 2, border: '4px solid var(--color-warm-white)' }} className="timeline-dot"></div>

                                    {/* Content Card */}
                                    <div style={{ width: '45%', backgroundColor: 'var(--color-soft-cream)', padding: '2rem', borderRadius: '4px', position: 'relative' }} className="timeline-content">
                                        <h3 style={{ color: 'var(--color-antique-gold)', fontSize: '2rem', marginBottom: '0.5rem', fontFamily: 'var(--font-heading)' }}>{item.year}</h3>
                                        <h4 style={{ fontSize: '1.2rem', marginBottom: '1rem', fontWeight: 600 }}>{item.title}</h4>
                                        <p style={{ opacity: 0.8, lineHeight: 1.6 }}>{item.desc}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section style={{ padding: '6rem 5%', backgroundColor: 'var(--color-deep-charcoal)', color: 'var(--color-warm-white)', textAlign: 'center' }}>
                <ScrollReveal>
                    <div className="container">
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1.5rem', color: 'var(--color-warm-white)' }}>Be Part of Our Story</h2>
                        <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
                            Experience the warmth, luxury, and unmatched hospitality that defines PSK Inn.
                        </p>
                        <a href="/rooms" className="btn-primary" style={{ backgroundColor: 'var(--color-antique-gold)', color: 'var(--color-warm-white)', border: 'none' }}>
                            Explore Accommodations
                        </a>
                    </div>
                </ScrollReveal>
            </section>

            {/* Mobile Timeline CSS Fix (Add inline style for mobile responsiveness) */}
            <style dangerouslySetInnerHTML={{
                __html: `
                @media (max-width: 768px) {
                    .timeline-line { left: 20px !important; }
                    .timeline-dot { left: 20px !important; }
                    .timeline-content { width: calc(100% - 50px) !important; margin-left: 50px !important; }
                    .timeline-content::before { display: none; }
                }
            `}} />
        </div>
    );
}
