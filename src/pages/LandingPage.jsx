import { Link } from 'react-router-dom';
import products from '../data/products';
import FeaturedCard from '../components/FeaturedCard';
import ScrollReveal from '../components/ScrollReveal';

const featuredProducts = [products[0], products[4], products[3]];

export default function LandingPage() {
    return (
        <main>
            {/* ============ HERO SECTION ============ */}
            <section className="relative h-screen flex items-center justify-center overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0">
                    <img
                        src="https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=1600&q=80"
                        alt="Luxury perfume bottles in dark setting"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-b from-dark/70 via-dark/50 to-dark" />
                </div>

                {/* Hero Content */}
                <div className="relative z-10 text-center px-6 max-w-3xl">
                    <div className="animate-fade-in-up">
                        <span className="inline-block text-xs tracking-[0.6em] uppercase text-primary mb-6 border border-primary/30 px-5 py-2">
                            Established 2018 — Paris
                        </span>
                    </div>

                    <h1
                        className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-white mb-6 tracking-wide animate-fade-in-up"
                        style={{ animationDelay: '200ms' }}
                    >
                        MAISON NOIRE
                    </h1>

                    <p
                        className="font-heading text-lg sm:text-xl text-white/60 italic mb-10 animate-fade-in-up"
                        style={{ animationDelay: '400ms' }}
                    >
                        Where Darkness Meets Desire
                    </p>

                    <div className="animate-fade-in-up mt-4" style={{ animationDelay: '600ms' }}>
                        <Link
                            to="/collection"
                            className="inline-block bg-primary text-dark text-sm tracking-[0.3em] uppercase px-10 py-4 hover:bg-primary-light transition-colors duration-300 font-medium"
                        >
                            Explore Collection
                        </Link>
                    </div>
                </div>
            </section>

            {/* ============ BRAND INTRO ============ */}
            <section className="bg-cream py-28 md:py-36">
                <div className="max-w-3xl mx-auto px-6 text-center">
                    <ScrollReveal>
                        <span className="text-xs tracking-[0.4em] uppercase text-primary mb-6 block text-center">
                            Our Philosophy
                        </span>
                    </ScrollReveal>
                    <ScrollReveal delay={100}>
                        <h2 className="font-heading text-3xl md:text-4xl text-dark mb-10 text-center">
                            Born from Obsession,{' '}
                            <span className="italic text-primary">Crafted in Shadows</span>
                        </h2>
                    </ScrollReveal>
                    <ScrollReveal delay={200}>
                        <p className="text-muted leading-relaxed text-base md:text-lg mb-6 text-center mx-auto max-w-2xl">
                            Maison Noire was founded on a single belief: that the most
                            extraordinary fragrances are born not from convention, but from the
                            courage to explore the unknown. Each perfume in our collection is a
                            journey into uncharted olfactory territory — crafted from the
                            rarest ingredients sourced from six continents.
                        </p>
                    </ScrollReveal>
                    <ScrollReveal delay={300}>
                        <p className="text-muted leading-relaxed text-base md:text-lg text-center mx-auto max-w-2xl">
                            Our master perfumer spends up to two years developing each scent,
                            layering rare absolutes and hand-distilled essences until every
                            drop tells a story that is uniquely, unmistakably Noire.
                        </p>
                    </ScrollReveal>
                </div>
            </section>

            {/* ============ FEATURED PRODUCTS ============ */}
            <section className="bg-dark py-28 md:py-36">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <ScrollReveal>
                        <div className="text-center mb-20">
                            <span className="text-xs tracking-[0.4em] uppercase text-primary mb-5 block">
                                Curated Selection
                            </span>
                            <h2 className="font-heading text-3xl md:text-4xl text-white">
                                Signature Creations
                            </h2>
                        </div>
                    </ScrollReveal>

                    <div className="flex flex-col gap-1">
                        {featuredProducts.map((product, index) => (
                            <ScrollReveal key={product.id} delay={index * 150}>
                                <FeaturedCard product={product} index={index} />
                            </ScrollReveal>
                        ))}
                    </div>

                    <ScrollReveal delay={400}>
                        <div className="text-center mt-16">
                            <Link
                                to="/collection"
                                className="inline-block border border-primary/40 text-primary text-sm tracking-[0.3em] uppercase px-10 py-4 hover:bg-primary hover:text-dark transition-all duration-300"
                            >
                                View Full Collection
                            </Link>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* ============ BRAND STATEMENT ============ */}
            <section className="bg-dark-light py-28 md:py-36 relative overflow-hidden">
                <div className="absolute inset-0 opacity-5">
                    <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-transparent" />
                </div>
                <div className="max-w-4xl mx-auto px-6 text-center relative z-10">
                    <ScrollReveal>
                        <blockquote className="font-heading text-2xl md:text-3xl lg:text-4xl text-white/80 italic leading-relaxed mb-10 text-center">
                            "A fragrance is not worn — it is inhabited. Every Maison Noire
                            creation is an invitation to step into another world."
                        </blockquote>
                    </ScrollReveal>
                    <ScrollReveal delay={200}>
                        <p className="text-xs tracking-[0.4em] uppercase text-primary text-center">
                            — Élise Moreau, Founder & Master Perfumer
                        </p>
                    </ScrollReveal>
                </div>
            </section>
        </main>
    );
}