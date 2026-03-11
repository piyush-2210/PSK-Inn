import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{ backgroundColor: 'var(--color-soft-cream)', paddingTop: '5rem', paddingBottom: '2rem' }}>
            <div className="container" style={{ padding: '0 5%' }}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem', marginBottom: '4rem' }}>

                    {/* Brand Col */}
                    <div>
                        <Link to="/" style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                            <span style={{ fontFamily: 'var(--font-heading)', fontSize: '2rem', color: 'var(--color-antique-gold)', fontWeight: 600 }}>
                                PSK INN
                            </span>
                            <span style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.2em' }}>
                                Where Elegance Meets Celebration
                            </span>
                        </Link>
                        <p style={{ fontSize: '0.9rem', lineHeight: 1.6, color: 'var(--color-deep-charcoal)', opacity: 0.8, marginBottom: '1.5rem' }}>
                            Experience luxury, comfort, and grandeur at PSK Inn. Your perfect destination for memorable stays and extraordinary events.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            <a href="https://www.instagram.com/hotelpskinn/" style={{ color: 'var(--color-antique-gold)' }} aria-label="Instagram"><Instagram size={20} /></a>
                            <a href="https://www.facebook.com/hotelpskinn/" style={{ color: 'var(--color-antique-gold)' }} aria-label="Facebook"><Facebook size={20} /></a>
                            <a href="#" style={{ color: 'var(--color-antique-gold)' }} aria-label="Twitter"><Twitter size={20} /></a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--color-deep-charcoal)' }}>Quick Links</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {['Home', 'Rooms & Suites', 'Banquet & Events', 'Gallery', 'Contact Us'].map((link) => (
                                <li key={link}>
                                    <Link to={link === 'Home' ? '/' : `/${link.split(' ')[0].toLowerCase()}`} style={{ fontSize: '0.9rem', transition: 'color 0.3s', color: 'var(--color-deep-charcoal)', opacity: 0.8 }} onMouseEnter={(e) => e.target.style.color = 'var(--color-antique-gold)'} onMouseLeave={(e) => e.target.style.color = 'var(--color-deep-charcoal)'}>
                                        {link}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.4rem', marginBottom: '1.5rem', color: 'var(--color-deep-charcoal)' }}>Contact Us</h4>
                        <ul style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                            <li style={{ display: 'flex', gap: '0.8rem', alignItems: 'flex-start' }}>
                                <MapPin size={18} style={{ color: 'var(--color-antique-gold)', flexShrink: 0, marginTop: '4px' }} />
                                <a href="https://maps.google.com/?q=Hotel+Psk+Inn,+GT+Rd,+opp.+Raymond+Showroom,+Alkapuri+Phase+1,+Mughalsarai,+UP+232101" target="_blank" rel="noopener noreferrer" style={{ fontSize: '0.9rem', opacity: 0.8, color: 'inherit', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-antique-gold)'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>Hotel Psk Inn, GT Rd, opp. Raymond Showroom<br />Alkapuri Phase 1, Mughalsarai, UP 232101</a>
                            </li>
                            <li style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                                <Phone size={18} style={{ color: 'var(--color-antique-gold)', flexShrink: 0 }} />
                                <a href="tel:+917565000621" style={{ fontSize: '0.9rem', opacity: 0.8, color: 'inherit', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-antique-gold)'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>+91 75650 00621</a>
                            </li>
                            <li style={{ display: 'flex', gap: '0.8rem', alignItems: 'center' }}>
                                <Mail size={18} style={{ color: 'var(--color-antique-gold)', flexShrink: 0 }} />
                                <a href="mailto:pskinnhotel@gmail.com" style={{ fontSize: '0.9rem', opacity: 0.8, color: 'inherit', textDecoration: 'none' }} onMouseEnter={(e) => e.target.style.color = 'var(--color-antique-gold)'} onMouseLeave={(e) => e.target.style.color = 'inherit'}>pskinnhotel@gmail.com</a>
                            </li>
                        </ul>
                    </div>



                </div>

                {/* Bottom Bar */}
                <div style={{
                    borderTop: '1px solid rgba(44, 36, 22, 0.1)',
                    paddingTop: '2rem',
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: '1rem'
                }}>
                    <p style={{ fontSize: '0.8rem', opacity: 0.6 }}>
                        &copy; {new Date().getFullYear()} PSK Inn. All rights reserved.
                    </p>
                    <div style={{ display: 'flex', gap: '1.5rem' }}>
                        <a href="#" style={{ fontSize: '0.8rem', opacity: 0.6 }}>Privacy Policy</a>
                        <a href="#" style={{ fontSize: '0.8rem', opacity: 0.6 }}>Terms of Service</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}
