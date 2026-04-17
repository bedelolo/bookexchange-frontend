import React, { useEffect, useState } from 'react';
import { Heart, Loader2 } from 'lucide-react';
import BookCard from '../components/BookCard';
import api from '../services/api';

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
            ]);
        } finally {
            setLoading(false);
        }
    };

    if (loading) return (
        <div className="flex flex-col items-center justify-center min-h-[50vh] space-y-4">
            <Loader2 className="h-12 w-12 text-primary-600 animate-spin" />
            <p className="text-gray-400 font-bold animate-pulse">Chargement de vos favoris...</p>
        </div>
    );

    return (
        <div className="py-12 animate-in fade-in duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center space-x-4 mb-8">
                    <Heart className="h-8 w-8 text-red-500 fill-current" />
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight">Mes Favoris</h1>
                </div>

                {favorites.length > 0 ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                        {favorites.map((book) => (
                            <BookCard
                                key={book.id}
                                id={book.id}
                                title={book.title}
                                author={book.author}
                                price={book.price}
                                condition={book.condition}
                                category={book.category}
                                image={book.images?.[0]}
                            />
                        ))}
                    </div>
                ) : (
                    <div className="text-center py-20 bg-gray-50 rounded-[3rem] border border-dashed border-gray-200">
                        <Heart className="h-16 w-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-xl font-bold text-gray-900 mb-2">Aucun favori pour le moment</h3>
                        <p className="text-gray-500">Explorez le catalogue pour ajouter des livres à votre liste.</p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Favorites;
