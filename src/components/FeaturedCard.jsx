import { Link } from 'react-router-dom';

export default function FeaturedCard({ product, index }) {
    const isEven = index % 2 === 0;

    return (
        <Link
            to={`/product/${product.id}`}
            className={`group grid grid-cols-1 md:grid-cols-2 gap-0 items-stretch
        ${isEven ? '' : 'md:direction-rtl'}`}
        >
            {/* Image Side */}
            <div className={`relative overflow-hidden aspect-[4/5] md:aspect-auto ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark/40 via-transparent to-transparent" />
            </div>

            {/* Text Side */}
            <div
                className={`flex flex-col justify-center px-10 py-14 md:px-14 md:py-16 lg:px-20 lg:py-20 bg-dark-light
          ${isEven ? 'md:order-2' : 'md:order-1'}`}
            >
                <span className="text-xs tracking-[0.4em] uppercase text-primary mb-4 block">
                    {product.category}
                </span>
                <h3 className="font-heading text-3xl lg:text-4xl text-white mb-4 group-hover:text-primary transition-colors duration-300 leading-tight">
                    {product.name}
                </h3>
                <p className="text-white/60 leading-relaxed mb-8 max-w-md text-[15px]">
                    {product.shortDescription}
                </p>
                <div className="flex items-center gap-6">
                    <span className="text-primary text-xl font-heading">${product.price}</span>
                    <span className="text-xs tracking-[0.3em] uppercase text-white/40 group-hover:text-primary transition-colors duration-300 border-b border-white/20 group-hover:border-primary pb-1">
                        Discover →
                    </span>
                </div>
            </div>
        </Link>
    );
}