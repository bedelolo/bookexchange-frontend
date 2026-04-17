import React from 'react';
import { Search, SlidersHorizontal, Loader2, X } from 'lucide-react';
import BookCard from '../components/BookCard';
import api from '../services/api';
import { motion } from 'framer-motion';

const Books: React.FC = () => {
    const [books, setBooks] = React.useState<any[]>([]);
    const [loading, setLoading] = React.useState(true);
    const [search, setSearch] = React.useState('');
    const [city, setCity] = React.useState('');
    const [category, setCategory] = React.useState('');
    const [showFilters, setShowFilters] = React.useState(false);

    const categories = ['Fiction', 'Business', 'Programmation', 'Histoire', 'Psychologie', 'Art'];

    React.useEffect(() => {
        fetchBooks();
    }, [category]);

    const fetchBooks = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/books', {
                params: { search, category, city }
            });
            setBooks(data.data || []);
        } catch (err) {
            console.error('Error fetching books:', err);
            setBooks([
                { id: '1', title: 'Père Riche Père Pauvre', author: 'Robert Kiyosaki', price: 5000, condition: 'LIKE_NEW', category: 'Business' },
                { id: '2', title: 'Clean Code', author: 'Robert C. Martin', price: 12000, condition: 'NEW', category: 'Programmation' },
                { id: '3', title: 'L\'Alchimiste', author: 'Paulo Coelho', price: 3500, condition: 'GOOD', category: 'Fiction' },
                { id: '4', title: 'Sapiens', author: 'Yuval Noah Harari', price: 8000, condition: 'FAIR', category: 'Histoire' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        fetchBooks();
    };

    return (
        <div className="space-y-12">
            {/* Header & Search */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
                <div className="space-y-4">
                    <h1 className="text-4xl lg:text-5xl font-serif font-black text-primary-900 tracking-tight">
                        La Bibliothèque
                    </h1>
                    <p className="text-primary-600 font-medium max-w-md">
                        Explorez notre collection curée de livres d'occasion, prêts pour une nouvelle aventure.
                    </p>
                </div>

                <form onSubmit={handleSearch} className="flex-1 max-w-xl flex items-center space-x-4">
                    <div className="relative flex-1 group">
                        <Search className="absolute left-6 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-400 group-focus-within:text-primary-800 transition-colors" />
                        <input
                            type="text"
                            placeholder="Rechercher un livre, un auteur..."
                            className="w-full bg-white border border-primary-100 rounded-full py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-primary-900/10 focus:border-terracotta-500 transition-all font-medium shadow-sm hover:shadow-md"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                        />
                    </div>
                    {/* City input */}
                    <div className="relative group hidden sm:block w-48">
                        <div className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-primary-400 group-focus-within:text-primary-800 transition-colors flex items-center justify-center">
                            📍
                        </div>
                        <input
                            type="text"
                            placeholder="Ville..."
                            className="w-full bg-white border border-primary-100 rounded-full py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-900/10 focus:border-terracotta-500 transition-all font-medium shadow-sm hover:shadow-md"
                            value={city}
                            onChange={(e) => setCity(e.target.value)}
                        />
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowFilters(!showFilters)}
                        className={`p-4 rounded-full border transition-all duration-300 ${showFilters ? 'bg-primary-900 text-sand-50 border-primary-900' : 'bg-white text-primary-600 border-primary-100 hover:border-primary-300'}`}
                    >
                        <SlidersHorizontal className="h-5 w-5" />
                    </button>
                </form>
            </div>

            {/* Filter Chips */}
            <div className="flex items-center space-x-3 overflow-x-auto pb-4 scrollbar-hide">
                <button
                    onClick={() => setCategory('')}
                    className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${!category ? 'bg-primary-800 text-sand-50 shadow-lg shadow-primary-900/20' : 'bg-white text-primary-600 border border-primary-100 hover:border-terracotta-300 hover:text-terracotta-600'}`}
                >
                    Tout voir
                </button>
                {categories.map((cat) => (
                    <button
                        key={cat}
                        onClick={() => setCategory(cat === category ? '' : cat)}
                        className={`px-6 py-2.5 rounded-full text-sm font-bold whitespace-nowrap transition-all duration-300 ${category === cat ? 'bg-terracotta-500 text-white shadow-lg shadow-terracotta-500/20' : 'bg-white text-primary-600 border border-primary-100 hover:border-terracotta-300 hover:text-terracotta-600'}`}
                    >
                        {cat}
                    </button>
                ))}
            </div>

            {/* Grid */}
            {loading ? (
                <div className="flex flex-col items-center justify-center py-40 space-y-6">
                    <Loader2 className="h-12 w-12 text-terracotta-500 animate-spin" />
                    <p className="text-primary-400 font-serif font-bold italic animate-pulse">Recherche dans les rayons...</p>
                </div>
            ) : (
                <>
                    {books.length > 0 ? (
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                            {books.map((book, index) => (
                                <motion.div
                                    key={book.id}
                                    initial={{ opacity: 0, y: 20 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    transition={{ duration: 0.4, delay: index * 0.1 }}
                                >
                                    <BookCard
                                        id={book.id}
                                        title={book.title}
                                        author={book.author}
                                        price={book.price}
                                        condition={book.condition}
                                        category={book.category}
                                        image={book.images?.[0]}
                                        sold={book.sold}
                                    />
                                </motion.div>
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-40 border-2 border-dashed border-primary-100 rounded-[3rem] bg-white/50">
                            <div className="bg-sand-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                                <X className="h-10 w-10 text-primary-300" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold text-primary-900 mb-2">Aucun résultat</h3>
                            <p className="text-primary-500">Essayez une autre recherche ou parcourez nos catégories.</p>
                        </div>
                    )}
                </>
            )}
        </div>
    );
};

export default Books;
