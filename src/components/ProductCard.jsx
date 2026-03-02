import { Link } from 'react-router-dom';

export default function ProductCard({ product }) {
    return (
        <Link
            to={`/product/${product.id}`}
            className="group block"
        >
            <div className="relative overflow-hidden bg-cream rounded-sm">
                {/* Image Container — fixed aspect ratio */}
                <div className="aspect-[3/4] overflow-hidden">
                    <img
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                        loading="lazy"
                    />
                </div>

                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-dark/0 group-hover:bg-dark/20 transition-colors duration-300 flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100">
                    <span className="text-white text-xs tracking-[0.3em] uppercase bg-dark/80 backdrop-blur-sm px-6 py-3 rounded-sm">
                        View Details
                    </span>
                </div>
            </div>

            {/* Product Info */}
            <div className="pt-6 pb-2 flex flex-col gap-3">
                <div className="flex items-start justify-between gap-4">
                    <h3 className="font-heading text-lg text-dark group-hover:text-primary transition-colors duration-300">
                        {product.name}
                    </h3>
                    <span className="text-sm text-muted font-medium tracking-wide shrink-0">
                        ${product.price}
                    </span>
                </div>
                <p className="text-sm text-muted leading-relaxed line-clamp-2">
                    {product.shortDescription}
                </p>
                <span className="text-xs text-primary/70 tracking-[0.2em] uppercase">
                    {product.category}
                </span>
            </div>
        </Link>
    );
}
