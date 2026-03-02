/* eslint-disable react-hooks/set-state-in-effect */
import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';

const navLinks = [
    { to: '/', label: 'Home' },
    { to: '/collection', label: 'Collection' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const location = useLocation();

    useEffect(() => {
        const handleScroll = () => setScrolled(window.scrollY > 50);
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        setMobileOpen(false);
    }, [location]);

    const isHome = location.pathname === '/';
    const navBg = scrolled || !isHome
        ? 'bg-dark/95 backdrop-blur-md shadow-lg'
        : 'bg-transparent';

    return (
        <nav
            className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBg}`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex items-center justify-between h-20">
                    {/* Logo */}
                    <Link to="/" className="group flex flex-col items-start">
                        <span className="font-heading text-2xl tracking-[0.3em] text-white font-medium">
                            MAISON NOIRE
                        </span>
                        <span className="text-[10px] tracking-[0.5em] text-primary uppercase">
                            Paris
                        </span>
                    </Link>

                    {/* Desktop Links */}
                    <div className="hidden md:flex items-center gap-10">
                        {navLinks.map((link) => (
                            <Link
                                key={link.to}
                                to={link.to}
                                className={`text-sm tracking-[0.2em] uppercase transition-colors duration-300
                  ${location.pathname === link.to
                                        ? 'text-primary'
                                        : 'text-white/70 hover:text-primary'
                                    }`}
                            >
                                {link.label}
                            </Link>
                        ))}
                    </div>

                    {/* Mobile Hamburger */}
                    <button
                        onClick={() => setMobileOpen(!mobileOpen)}
                        className="md:hidden flex flex-col gap-1.5 p-2 group"
                        aria-label="Toggle menu"
                    >
                        <span
                            className={`block w-6 h-0.5 bg-white transition-all duration-300
                ${mobileOpen ? 'rotate-45 translate-y-1.25' : ''}`}
                        />
                        <span
                            className={`block w-6 h-0.5 bg-white transition-all duration-300
                ${mobileOpen ? 'opacity-0' : ''}`}
                        />
                        <span
                            className={`block w-6 h-0.5 bg-white transition-all duration-300
                ${mobileOpen ? '-rotate-45 -translate-y-1.25' : ''}`}
                        />
                    </button>
                </div>
            </div>

            {/* Mobile Menu */}
            <div
                className={`md:hidden overflow-hidden transition-all duration-400 ease-in-out
          ${mobileOpen ? 'max-h-60 opacity-100' : 'max-h-0 opacity-0'}
          bg-dark/95 backdrop-blur-md`}
            >
                <div className="px-6 py-4 flex flex-col gap-4">
                    {navLinks.map((link) => (
                        <Link
                            key={link.to}
                            to={link.to}
                            className={`text-sm tracking-[0.2em] uppercase transition-colors duration-300
                ${location.pathname === link.to
                                    ? 'text-primary'
                                    : 'text-white/70 hover:text-primary'
                                }`}
                        >
                            {link.label}
                        </Link>
                    ))}
                </div>
            </div>
        </nav>
    );
}