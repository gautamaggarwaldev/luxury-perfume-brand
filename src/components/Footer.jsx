import { Link } from 'react-router-dom';

export default function Footer() {
    return (
        <footer className="bg-dark text-white">
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                {/* Top Section */}
                <div className="py-20 grid grid-cols-1 md:grid-cols-3 gap-14 border-b border-white/10">
                    {/* Brand */}
                    <div className="flex flex-col gap-5">
                        <h3 className="font-heading text-2xl tracking-[0.3em]">
                            MAISON NOIRE
                        </h3>
                        <p className="text-white/50 text-sm leading-relaxed max-w-xs">
                            Where Darkness Meets Desire. Crafting extraordinary fragrances
                            from the world's rarest ingredients since 2018.
                        </p>
                    </div>

                    {/* Navigation Links */}
                    <div className="flex flex-col gap-5">
                        <h4 className="text-xs tracking-[0.3em] uppercase text-primary">
                            Explore
                        </h4>
                        <div className="flex flex-col gap-4">
                            <Link
                                to="/"
                                className="text-sm text-white/50 hover:text-primary transition-colors duration-300"
                            >
                                Home
                            </Link>
                            <Link
                                to="/collection"
                                className="text-sm text-white/50 hover:text-primary transition-colors duration-300"
                            >
                                Collection
                            </Link>
                        </div>
                    </div>

                    {/* Contact / Social */}
                    <div className="flex flex-col gap-5">
                        <h4 className="text-xs tracking-[0.3em] uppercase text-primary">
                            Connect
                        </h4>
                        <div className="flex flex-col gap-4 text-sm text-white/50">
                            <span>contact@maisonnoire.com</span>
                            <span>+33 1 42 60 00 00</span>
                            <span>8 Rue du Faubourg Saint-Honoré, Paris</span>
                        </div>
                    </div>
                </div>

                {/* Bottom Section */}
                <div className="py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <p className="text-xs text-white/30 tracking-wider">
                        © {new Date().getFullYear()} MAISON NOIRE. All rights reserved.
                    </p>
                    <div className="flex items-center gap-6">
                        {['Instagram', 'Pinterest', 'Twitter'].map((social) => (
                            <a
                                key={social}
                                href="#"
                                className="text-xs text-white/30 hover:text-primary transition-colors duration-300 tracking-wider uppercase"
                            >
                                {social}
                            </a>
                        ))}
                    </div>
                </div>
            </div>
        </footer>
    );
}
