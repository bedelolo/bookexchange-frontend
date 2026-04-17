import React, { useState, useEffect } from 'react';
import { Settings, Package, TrendingUp, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import BookCard from '../components/BookCard';
import api from '../services/api';

const Profile: React.FC = () => {
    const [user, setUser] = useState<any>(null);
    const [listings, setListings] = useState<any[]>([]);
    const [favorites, setFavorites] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState<'listings' | 'favorites'>('listings');

    useEffect(() => {
        fetchData();
    }, []);

    const fetchData = async () => {
        try {
            setLoading(true);

            // Get user from local storage or API
            // We fetch fresh profile to be sure
            const { data: userData } = await api.get('/users/profile');
            setUser(userData.data);

            // Fetch listings and favorites in parallel using the fetched user ID
            const [listingsRes, favoritesRes] = await Promise.all([
                api.get(`/books?sellerId=${userData.data.id}`),
                api.get('/favorites')
            ]);

            setListings(listingsRes.data.data);
            setFavorites(favoritesRes.data.data); // These are favorite objects containing 'book'

        } catch (error) {
            console.error('Error fetching profile data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center min-h-[60vh]">
                <Loader2 className="h-12 w-12 animate-spin text-terracotta-500" />
            </div>
        );
    }

    if (!user) {
        return (
            <div className="text-center py-20">
                <h2 className="text-2xl font-bold text-gray-900">Utilisateur non trouvé</h2>
            </div>
        );
    }

    return (
        <div className="py-12 animate-in fade-in duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

                {/* Profile Header */}
                <div className="bg-white rounded-[2rem] p-8 sm:p-12 shadow-xl shadow-gray-100 mb-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-gray-100 relative overflow-hidden group">
                    <div className="absolute inset-0 bg-gradient-to-r from-primary-50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

                    <div className="relative flex flex-col md:flex-row items-center text-center md:text-left space-y-4 md:space-y-0 md:space-x-8">
                        <div className="relative">
                            <img
                                src={user.avatar || "https://ui-avatars.com/api/?name=" + user.firstName + "+" + user.lastName}
                                alt={user.firstName}
                                className="w-32 h-32 rounded-full object-cover border-4 border-white shadow-lg shadow-gray-200 ring-2 ring-primary-100"
                            />
                            <div className="absolute bottom-1 right-1 bg-green-500 w-6 h-6 rounded-full border-4 border-white"></div>
                        </div>

                        <div>
                            <h1 className="text-3xl font-black text-gray-900 tracking-tight mb-1">{user.firstName} {user.lastName}</h1>
                            <p className="text-gray-500 font-medium mb-4">{user.email}</p>
                            <span className="bg-gray-100 text-gray-600 px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider">
                                Membre depuis {new Date(user.createdAt).toLocaleDateString('fr-FR', { month: 'long', year: 'numeric' })}
                            </span>
                        </div>
                    </div>

                    <div className="flex flex-col sm:flex-row space-y-3 sm:space-y-0 sm:space-x-4 relative z-10 w-full md:w-auto">
                        <button className="flex items-center justify-center space-x-2 px-6 py-3 bg-white border-2 border-gray-100 rounded-xl text-gray-700 font-bold hover:border-primary-500 hover:text-primary-600 transition-all shadow-sm hover:shadow-md w-full sm:w-auto">
                            <Settings className="h-5 w-5" />
                            <span>Modifier</span>
                        </button>
                        <Link to="/add-book" className="flex items-center justify-center space-x-2 px-6 py-3 bg-gray-900 text-white rounded-xl font-bold hover:bg-primary-600 transition-all shadow-lg hover:shadow-primary-500/30 w-full sm:w-auto">
                            <Package className="h-5 w-5" />
                            <span>Nouvelle annonce</span>
                        </Link>
                        <Link to="/dashboard" className="flex items-center justify-center space-x-2 px-6 py-3 bg-terracotta-500 text-white rounded-xl font-bold hover:bg-terracotta-600 transition-all shadow-lg hover:shadow-terracotta-500/30 w-full sm:w-auto">
                            <TrendingUp className="h-5 w-5" />
                            <span>Ventes</span>
                        </Link>
                    </div>
                </div>

                {/* Tabs */}
                <div className="space-y-8">
                    <div className="flex items-center space-x-8 border-b border-gray-200">
                        <button
                            onClick={() => setActiveTab('listings')}
                            className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all relative ${activeTab === 'listings' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            Mes Annonces ({listings.length})
                            {activeTab === 'listings' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-t-full" />}
                        </button>
                        <button
                            onClick={() => setActiveTab('favorites')}
                            className={`pb-4 text-sm font-bold uppercase tracking-wider transition-all relative ${activeTab === 'favorites' ? 'text-gray-900' : 'text-gray-400 hover:text-gray-600'}`}
                        >
                            Mes Favoris ({favorites.length})
                            {activeTab === 'favorites' && <div className="absolute bottom-0 left-0 right-0 h-1 bg-primary-500 rounded-t-full" />}
                        </button>
                    </div>

                    {/* Content */}
                    <div>
                        {activeTab === 'listings' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                {listings.map((book) => (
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
                                <Link to="/add-book" className="border-2 border-dashed border-gray-200 rounded-3xl flex flex-col items-center justify-center text-gray-400 hover:border-primary-500 hover:text-primary-500 transition-all min-h-[400px] cursor-pointer group bg-gray-50 hover:bg-white">
                                    <div className="bg-white p-4 rounded-full shadow-sm group-hover:shadow-md transition-all mb-4">
                                        <Package className="h-8 w-8" />
                                    </div>
                                    <span className="font-bold">Ajouter un livre</span>
                                </Link>
                            </div>
                        )}

                        {activeTab === 'favorites' && (
                            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 animate-in fade-in slide-in-from-bottom-2 duration-300">
                                {favorites.map((fav) => (
                                    <BookCard
                                        key={fav.book.id}
                                        id={fav.book.id}
                                        title={fav.book.title}
                                        author={fav.book.author}
                                        price={fav.book.price}
                                        condition={fav.book.condition}
                                        category={fav.book.category}
                                        image={fav.book.images?.[0]}
                                    />
                                ))}
                                {favorites.length === 0 && (
                                    <div className="col-span-full text-center py-12 text-gray-400">
                                        <div className="flex justify-center mb-4">
                                            <TrendingUp className="h-12 w-12 opacity-20" />
                                        </div>
                                        <p>Aucun favori pour le moment.</p>
                                        <Link to="/books" className="text-terracotta-500 font-bold hover:underline mt-2 inline-block">Découvrir des livres</Link>
                                    </div>
                                )}
                            </div>
                        )}
                    </div>

                </div>

            </div>
        </div>
    );
};

export default Profile;
