import { useState, useMemo } from 'react';
import products from '../data/products';
import ProductCard from '../components/ProductCard';
import ScrollReveal from '../components/ScrollReveal';

const categories = ['All', ...new Set(products.map((p) => p.category))];

const sortOptions = [
    { value: 'default', label: 'Featured' },
    { value: 'price-asc', label: 'Price: Low → High' },
    { value: 'price-desc', label: 'Price: High → Low' },
    { value: 'name-asc', label: 'Name: A → Z' },
];

export default function CollectionPage() {
    const [activeCategory, setActiveCategory] = useState('All');
    const [sortBy, setSortBy] = useState('default');

    const filteredProducts = useMemo(() => {
        let result = activeCategory === 'All'
            ? [...products]
            : products.filter((p) => p.category === activeCategory);

        switch (sortBy) {
            case 'price-asc':
                result.sort((a, b) => a.price - b.price);
                break;
            case 'price-desc':
                result.sort((a, b) => b.price - a.price);
                break;
            case 'name-asc':
                result.sort((a, b) => a.name.localeCompare(b.name));
                break;
            default:
                break;
        }

        return result;
    }, [activeCategory, sortBy]);

    return (
        <main className="bg-white min-h-screen">
            {/* Page Header */}
            <section className="bg-dark pt-32 pb-16 md:pt-36 md:pb-20">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 text-center">
                    <span className="text-xs tracking-[0.4em] uppercase text-primary mb-4 block animate-fade-in-up">
                        Our Fragrances
                    </span>
                    <h1 className="font-heading text-4xl md:text-5xl text-white animate-fade-in-up" style={{ animationDelay: '100ms' }}>
                        The Collection
                    </h1>
                    <p className="text-white/40 mt-4 max-w-lg mx-auto animate-fade-in-up" style={{ animationDelay: '200ms' }}>
                        Ten extraordinary fragrances, each a masterwork of rare ingredients
                        and uncompromising artistry.
                    </p>
                </div>
            </section>

            {/* Filters & Sort */}
            <section className="bg-cream border-b border-cream-dark">
                <div className="max-w-7xl mx-auto px-6 lg:px-10 py-6">
                    <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                        {/* Category Filter */}
                        <div className="flex flex-wrap items-center gap-2">
                            {categories.map((cat) => (
                                <button
                                    key={cat}
                                    onClick={() => setActiveCategory(cat)}
                                    className={`text-xs tracking-[0.15em] uppercase px-4 py-2 rounded-sm transition-all duration-300
                    ${activeCategory === cat
                                            ? 'bg-dark text-white'
                                            : 'bg-transparent text-muted hover:text-dark hover:bg-cream-dark'
                                        }`}
                                >
                                    {cat}
                                </button>
                            ))}
                        </div>

                        {/* Sort Dropdown */}
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="text-xs tracking-[0.1em] uppercase bg-white border border-cream-dark text-muted px-4 py-2 rounded-sm cursor-pointer focus:outline-none focus:border-primary transition-colors duration-300"
                        >
                            {sortOptions.map((opt) => (
                                <option key={opt.value} value={opt.value}>
                                    {opt.label}
                                </option>
                            ))}
                        </select>
                    </div>
                </div>
            </section>

            {/* Product Grid */}
            <section className="py-12 md:py-16">
                <div className="max-w-7xl mx-auto px-6 lg:px-10">
                    {filteredProducts.length === 0 ? (
                        <div className="text-center py-20">
                            <p className="text-muted text-lg">No fragrances found in this category.</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
                            {filteredProducts.map((product, index) => (
                                <ScrollReveal key={product.id} delay={index * 80}>
                                    <ProductCard product={product} />
                                </ScrollReveal>
                            ))}
                        </div>
                    )}

                    {/* Product Count */}
                    <div className="text-center mt-12 pt-8 border-t border-cream-dark">
                        <p className="text-xs text-muted tracking-[0.2em] uppercase">
                            Showing {filteredProducts.length} of {products.length} fragrances
                        </p>
                    </div>
                </div>
            </section>
        </main>
    );
}
