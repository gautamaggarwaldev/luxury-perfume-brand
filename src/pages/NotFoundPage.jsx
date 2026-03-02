import { Link } from 'react-router-dom';

export default function NotFoundPage() {
    return (
        <main className="bg-dark min-h-screen flex items-center justify-center">
            <div className="text-center px-6 py-20">
                <h1 className="font-heading text-8xl md:text-9xl text-primary/20 mb-4">
                    404
                </h1>
                <h2 className="font-heading text-2xl md:text-3xl text-white mb-4">
                    Page Not Found
                </h2>
                <p className="text-white/40 mb-8 max-w-md mx-auto">
                    The page you're looking for seems to have vanished into the ether,
                    much like the top notes of a fleeting fragrance.
                </p>
                <Link
                    to="/"
                    className="inline-block bg-primary text-dark text-sm tracking-[0.2em] uppercase px-8 py-3 hover:bg-primary-light transition-colors duration-300 font-medium"
                >
                    Return Home
                </Link>
            </div>
        </main>
    );
}
