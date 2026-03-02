import { useParams, Link } from 'react-router-dom';
import products from '../data/products';
import ScrollReveal from '../components/ScrollReveal';

function NotesList({ title, notes }) {
    return (
        <div>
            <h4 className="text-xs tracking-[0.3em] uppercase text-primary mb-3">
                {title}
            </h4>
            <div className="flex flex-wrap gap-2">
                {notes.map((note) => (
                    <span
                        key={note}
                        className="text-sm text-muted bg-cream px-3 py-1.5 rounded-sm"
                    >
                        {note}
                    </span>
                ))}
            </div>
        </div>
    );
}

function SpecItem({ label, value }) {
    return (
        <div className="flex items-start gap-4 py-3 border-b border-cream-dark last:border-0">
            <span className="text-xs tracking-[0.2em] uppercase text-muted w-28 shrink-0">
                {label}
            </span>
            <span className="text-sm text-dark">{value}</span>
        </div>
    );
}

export default function ProductDetailPage() {
    const { id } = useParams();
    const product = products.find((p) => p.id === id);

    // Graceful error for invalid product ID
    if (!product) {
        return (
            <main className="bg-white min-h-screen flex items-center justify-center">
                <div className="text-center px-6 py-20">
                    <span className="text-6xl mb-6 block">🔍</span>
                    <h1 className="font-heading text-3xl md:text-4xl text-dark mb-4">
                        Fragrance Not Found
                    </h1>
                    <p className="text-muted mb-8 max-w-md mx-auto">
                        The perfume you're looking for doesn't exist in our collection.
                        It may have been discontinued or the link may be incorrect.
                    </p>
                    <Link
                        to="/collection"
                        className="inline-block bg-dark text-white text-sm tracking-[0.2em] uppercase px-8 py-3 hover:bg-primary hover:text-dark transition-all duration-300"
                    >
                        Browse Collection
                    </Link>
                </div>
            </main>
        );
    }

    return (
        <main className="bg-white min-h-screen">
            {/* Breadcrumb */}
            <div className="bg-dark pt-24 pb-4">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    <nav className="flex items-center gap-2 text-xs text-white/40">
                        <Link to="/" className="hover:text-primary transition-colors duration-300">
                            Home
                        </Link>
                        <span>/</span>
                        <Link to="/collection" className="hover:text-primary transition-colors duration-300">
                            Collection
                        </Link>
                        <span>/</span>
                        <span className="text-primary">{product.name}</span>
                    </nav>
                </div>
            </div>

            {/* Product Detail */}
            <section className="bg-dark pb-16 md:pb-0">
                <div className="max-w-7xl mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
                        {/* Image — Left */}
                        <ScrollReveal direction="left">
                            <div className="relative aspect-[3/4] md:aspect-auto md:h-full md:min-h-[700px] overflow-hidden">
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-dark/10" />
                            </div>
                        </ScrollReveal>

                        {/* Info — Right */}
                        <ScrollReveal direction="right">
                            <div className="p-8 md:p-12 lg:p-16 flex flex-col justify-center bg-white md:min-h-[700px]">
                                <span className="text-xs tracking-[0.4em] uppercase text-primary mb-4">
                                    {product.category}
                                </span>

                                <h1 className="font-heading text-4xl lg:text-5xl text-dark mb-2">
                                    {product.name}
                                </h1>

                                <span className="font-heading text-2xl text-primary mb-8">
                                    ${product.price}
                                </span>

                                {/* Full Description */}
                                <div className="mb-10">
                                    {product.fullDescription.split('\n\n').map((para, i) => (
                                        <p
                                            key={i}
                                            className="text-muted leading-relaxed text-[15px] mb-4 last:mb-0"
                                        >
                                            {para}
                                        </p>
                                    ))}
                                </div>

                                {/* Fragrance Notes */}
                                <div className="mb-10 space-y-5">
                                    <h3 className="font-heading text-lg text-dark border-b border-cream-dark pb-3">
                                        Fragrance Notes
                                    </h3>
                                    <NotesList title="Top Notes" notes={product.fragranceNotes.top} />
                                    <NotesList title="Heart Notes" notes={product.fragranceNotes.heart} />
                                    <NotesList title="Base Notes" notes={product.fragranceNotes.base} />
                                </div>

                                {/* Specs */}
                                <div>
                                    <h3 className="font-heading text-lg text-dark border-b border-cream-dark pb-3 mb-2">
                                        Specifications
                                    </h3>
                                    <SpecItem label="Size" value={product.size} />
                                    <SpecItem label="Longevity" value={product.longevity} />
                                    <SpecItem label="Occasion" value={product.occasion} />
                                    <SpecItem label="Category" value={product.category} />
                                </div>

                                {/* Back Link */}
                                <div className="mt-10">
                                    <Link
                                        to="/collection"
                                        className="inline-flex items-center gap-2 text-sm text-muted hover:text-primary transition-colors duration-300"
                                    >
                                        <span>←</span>
                                        <span className="tracking-[0.15em] uppercase">Back to Collection</span>
                                    </Link>
                                </div>
                            </div>
                        </ScrollReveal>
                    </div>
                </div>
            </section>

            {/* Related Products suggestion */}
            <section className="bg-cream py-16 md:py-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
                    <ScrollReveal>
                        <h2 className="font-heading text-2xl text-dark mb-8">
                            You May Also Enjoy
                        </h2>
                    </ScrollReveal>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                        {products
                            .filter((p) => p.category === product.category && p.id !== product.id)
                            .slice(0, 3)
                            .map((p, i) => (
                                <ScrollReveal key={p.id} delay={i * 100}>
                                    <Link to={`/product/${p.id}`} className="group block">
                                        <div className="aspect-[3/4] overflow-hidden rounded-sm mb-4">
                                            <img
                                                src={p.image}
                                                alt={p.name}
                                                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                                                loading="lazy"
                                            />
                                        </div>
                                        <h3 className="font-heading text-lg text-dark group-hover:text-primary transition-colors duration-300">
                                            {p.name}
                                        </h3>
                                        <span className="text-sm text-muted">${p.price}</span>
                                    </Link>
                                </ScrollReveal>
                            ))}
                    </div>
                </div>
            </section>
        </main>
    );
}
