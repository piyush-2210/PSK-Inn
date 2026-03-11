import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
import ScrollReveal from '../components/ScrollReveal';

export default function Catering() {
    return (
        <div style={{ paddingBottom: '5rem' }}>
            {/* Page Hero */}
            <section style={{ height: '60vh', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center', marginTop: '-80px' }}>
                <div style={{ position: 'absolute', top: 0, left: 0, width: '100%', height: '100%', backgroundImage: 'url("https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', filter: 'brightness(0.6)' }} />
                <div style={{ position: 'relative', zIndex: 10, textAlign: 'center', color: 'var(--color-warm-white)' }}>
                    <ScrollReveal>
                        <h1 style={{ fontSize: 'clamp(3rem, 5vw, 4.5rem)', marginBottom: '1rem' }}>Catering Services</h1>
                        <p style={{ fontSize: '1.1rem', letterSpacing: '0.1em', textTransform: 'uppercase' }}>Home / Catering</p>
                    </ScrollReveal>
                </div>
            </section>

            {/* Outdoor Catering details */}
            <section className="section-padding">
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(400px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                        <ScrollReveal>
                            <div style={{ paddingRight: '2rem' }}>
                                <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>Beyond Our Walls</h4>
                                <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>Outdoor Catering Services</h2>
                                <p style={{ fontSize: '1.1rem', lineHeight: 1.8, opacity: 0.8, marginBottom: '2rem' }}>
                                    Bring the PSK Inn culinary experience to your chosen venue. Our expert outdoor catering team ensures your off-site events are graced with the same gourmet excellence, impeccable service, and attention to detail that you expect from us.
                                </p>
                                <div style={{ display: 'grid', gridTemplateColumns: '1fr', gap: '1rem' }}>
                                    {[
                                        "Customized Menus for Any Occasion",
                                        "Live Cooking Stations & Counters",
                                        "Professional Waitstaff & Bartenders",
                                        "Premium Cutlery & Crockery Provision",
                                        "Flexible Delivery & Setup Options"
                                    ].map((feature, i) => (
                                        <div key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                            <CheckCircle2 style={{ color: 'var(--color-antique-gold)', flexShrink: 0 }} size={20} />
                                            <span style={{ opacity: 0.9 }}>{feature}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </ScrollReveal>
                        <ScrollReveal delay={0.2}>
                            <div style={{ height: '500px', borderRadius: '8px', overflow: 'hidden', backgroundImage: 'url("https://images.unsplash.com/photo-1555244162-803834f70033?auto=format&fit=crop&q=80")', backgroundSize: 'cover', backgroundPosition: 'center', boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }} />
                        </ScrollReveal>
                    </div>
                </div>
            </section>
            {/* Menu Highlights Gallery */}
            <section style={{ backgroundColor: 'var(--color-soft-cream)', paddingTop: '6rem', paddingBottom: '6rem' }}>
                <div className="container" style={{ textAlign: 'center' }}>
                    <ScrollReveal>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>A Taste of Excellence</h4>
                        <h2 style={{ fontSize: '3rem', marginBottom: '4rem' }}>Menu Highlights</h2>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '2rem', padding: '0 5%' }}>
                        {[
                            { name: 'Authentic Indian', desc: 'Rich curries, tandoor specialties, and regional delicacies prepared by master chefs.', img: 'https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&q=80' },
                            { name: 'Global Cuisine', desc: 'From Italian pastas to pan-Asian stir-fries, a world of flavors tailored for your guests.', img: 'https://images.unsplash.com/photo-1512152272829-e3139592d56f?auto=format&fit=crop&q=80' },
                            { name: 'Live Stations', desc: 'Interactive cooking experiences including chaat counters, live grills, and carving stations.', img: 'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&q=80' },
                            { name: 'Decadent Desserts', desc: 'A stunning array of traditional sweets, artisan cakes, and gourmet pastries.', img: 'https://images.unsplash.com/photo-1551024601-bec78aea704b?auto=format&fit=crop&q=80' }
                        ].map((item, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div className="card-hover" style={{ backgroundColor: 'var(--color-warm-white)', borderRadius: '8px', overflow: 'hidden', boxShadow: '0 10px 30px rgba(0,0,0,0.05)', textAlign: 'left' }}>
                                    <div style={{ height: '220px', backgroundImage: `url(${item.img})`, backgroundSize: 'cover', backgroundPosition: 'center' }}></div>
                                    <div style={{ padding: '2rem' }}>
                                        <h3 style={{ fontSize: '1.5rem', marginBottom: '0.8rem' }}>{item.name}</h3>
                                        <p style={{ opacity: 0.8, lineHeight: 1.6, fontSize: '0.95rem' }}>{item.desc}</p>
                                    </div>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="section-padding">
                <div className="container" style={{ textAlign: 'center', maxWidth: '1000px' }}>
                    <ScrollReveal>
                        <h4 style={{ textTransform: 'uppercase', letterSpacing: '0.2em', color: 'var(--color-antique-gold)', marginBottom: '1rem', fontSize: '0.9rem' }}>The PSK Inn Difference</h4>
                        <h2 style={{ fontSize: '3rem', marginBottom: '4rem' }}>Why Choose Us?</h2>
                    </ScrollReveal>

                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '3rem' }}>
                        {[
                            { icon: '👨‍🍳', title: 'Master Chefs', text: 'Culinary experts with decades of hospitality experience.' },
                            { icon: '🌿', title: 'Fresh Ingredients', text: 'Farm-to-table approach ensuring vibrant, natural flavors.' },
                            { icon: '✨', title: 'Impeccable Hygiene', text: 'Strict safety standards across all food prep & service.' },
                            { icon: '🥂', title: 'Bespoke Service', text: 'Menus tailored entirely to your dietary and event needs.' }
                        ].map((feature, i) => (
                            <ScrollReveal key={i} delay={i * 0.1}>
                                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                    <div style={{ fontSize: '3rem', marginBottom: '1rem' }}>{feature.icon}</div>
                                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem' }}>{feature.title}</h3>
                                    <p style={{ opacity: 0.8, lineHeight: 1.6, fontSize: '0.95rem' }}>{feature.text}</p>
                                </div>
                            </ScrollReveal>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section style={{ padding: '6rem 5%', backgroundColor: 'var(--color-antique-gold)', textAlign: 'center', color: 'var(--color-warm-white)' }}>
                <ScrollReveal>
                    <div className="container">
                        <h2 style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', marginBottom: '1.5rem', fontFamily: 'var(--font-heading)' }}>Ready to craft a memorable menu?</h2>
                        <p style={{ fontSize: '1.1rem', opacity: 0.9, marginBottom: '3rem', maxWidth: '600px', margin: '0 auto 3rem' }}>
                            Contact our event planning team today to discuss your catering requirements and request a personalized tasting session.
                        </p>
                        <a href="/contact" className="btn-primary" style={{ backgroundColor: 'var(--color-deep-charcoal)', color: 'var(--color-warm-white)' }}>
                            Request a Quote
                        </a>
                    </div>
                </ScrollReveal>
            </section>
        </div>
    );
}
