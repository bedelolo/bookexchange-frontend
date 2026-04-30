import React, { useEffect, useState } from 'react';
import { Heart, Loader2, BookOpen } from 'lucide-react';
import BookCard from '../components/BookCard';
import api from '../services/api';
import { motion } from 'framer-motion';

const Favorites: React.FC = () => {
    const [favorites, setFavorites] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchFavorites();
    }, []);

    const fetchFavorites = async () => {
        setLoading(true);
        try {
            const { data } = await api.get('/favorites');
            setFavorites(data.data || []);
        } catch (err) {
            console.error('Error fetching favorites:', err);
            // Mock data for demo
            setFavorites([
                { id: '1', title: 'Père Riche Père Pauvre', author: 'Robert Kiyosaki', price: 5000, condition: 'LIKE_NEW', category: 'Business' },
                { id: '3', title: 'L\'Alchimiste', author: 'Paulo Coelho', price: 3500, condition: 'GOOD', category: 'Fiction' },
                { id: '4', title: 'Sapiens', author: 'Yuval Noah Harari', price: 8000, condition: 'NEW', category: 'Histoire' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 30 },
        show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <div className="relative">
                <div className="absolute inset-0 bg-primary-200 rounded-full blur-xl animate-pulse"></div>
                <div className="bg-white p-4 rounded-full shadow-2xl relative z-10 border border-primary-50">
                    <Loader2 className="h-10 w-10 text-primary-600 animate-spin" />
                </div>
            </div>
            <p className="text-gray-500 font-bold tracking-widest uppercase text-sm animate-pulse" style={{ fontFamily: 'Outfit, sans-serif' }}>Chargement de vos trésors...</p>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#fafafa] relative overflow-hidden pb-24">
            {/* Background Decorative Blobs */}
            <div className="absolute top-0 left-0 w-full h-96 bg-gradient-to-b from-primary-50/50 to-transparent pointer-events-none"></div>
            <div className="absolute -top-40 -right-40 w-96 h-96 bg-red-100 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>
            <div className="absolute top-20 -left-20 w-72 h-72 bg-primary-200 rounded-full mix-blend-multiply filter blur-3xl opacity-30"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 relative z-10">
                {/* Glassmorphic Header */}
                <motion.div 
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="bg-white/40 backdrop-blur-3xl border border-white/60 p-8 rounded-[2.5rem] shadow-[0_8px_30px_rgb(0,0,0,0.04)] mb-12 flex flex-col md:flex-row items-center justify-between"
                >
                    <div className="flex items-center space-x-6">
                        <div className="bg-gradient-to-br from-red-400 to-red-600 p-4 rounded-[1.5rem] shadow-lg shadow-red-200">
                            <Heart className="h-8 w-8 text-white fill-white" />
                        </div>
                        <div>
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>Mes Favoris</h1>
                            <p className="text-gray-500 font-medium mt-1">Votre collection personnelle de {favorites.length} {favorites.length > 1 ? 'livres' : 'livre'}</p>
                        </div>
                    </div>
                </motion.div>

                {favorites.length > 0 ? (
                    <motion.div 
                        variants={containerVariants}
                        initial="hidden"
                        animate="show"
                        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8 xl:gap-10"
                    >
                        {favorites.map((book) => (
                            <motion.div key={book.id} variants={itemVariants}>
                                <BookCard
                                    id={book.id}
                                    title={book.title}
                                    author={book.author}
                                    price={book.price}
                                    condition={book.condition}
                                    category={book.category}
                                    image={book.images?.[0]}
                                />
                            </motion.div>
                        ))}
                    </motion.div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="text-center py-32 bg-white/50 backdrop-blur-xl rounded-[3rem] border border-white shadow-xl relative overflow-hidden"
                    >
                        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-5"></div>
                        <div className="relative z-10 flex flex-col items-center">
                            <div className="bg-gray-50 p-8 rounded-full mb-6 border border-gray-100 shadow-inner">
                                <Heart className="h-20 w-20 text-gray-300" />
                            </div>
                            <h3 className="text-3xl font-black text-gray-900 mb-3" style={{ fontFamily: 'Outfit, sans-serif' }}>Aucun coup de cœur ?</h3>
                            <p className="text-gray-500 max-w-md mx-auto font-medium text-lg mb-8">
                                Votre bibliothèque de favoris est vide. Explorez notre catalogue pour trouver votre prochaine lecture.
                            </p>
                            <button className="bg-primary-600 text-white px-8 py-4 rounded-[1.5rem] font-bold text-lg shadow-[0_8px_20px_rgba(2,132,199,0.3)] hover:bg-primary-700 hover:shadow-[0_12px_25px_rgba(2,132,199,0.4)] transition-all flex items-center gap-3">
                                <BookOpen className="h-5 w-5" />
                                Découvrir des livres
                            </button>
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Favorites;
