import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { ArrowLeft, Star, Heart, Share2, ShoppingBag, ShieldCheck, Truck, User, MessageCircle } from 'lucide-react';
import api from '../services/api';
import { motion } from 'framer-motion';

const BookDetails: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [book, setBook] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [currentUser, setCurrentUser] = useState<any>(null);
    const [similarBooks, setSimilarBooks] = useState<any[]>([]);

    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setCurrentUser(JSON.parse(storedUser));
        }

        const fetchBook = async () => {
            try {
                const { data } = await api.get(`/books/${id}`);
                const bookData = data.data;
                setBook(bookData);

                // Fetch similar books
                try {
                    const similarRes = await api.get('/books', {
                        params: { category: bookData.category, limit: 5 }
                    });
                    const filtered = (similarRes.data.data || []).filter((b: any) => b.id !== bookData.id).slice(0, 4);
                    setSimilarBooks(filtered);
                } catch (e) {
                    console.error("Failed to fetch similar books", e);
                }

            } catch (err) {
                console.error("Failed to fetch book details", err);
                setError("Impossible de charger les détails du livre.");
            } finally {
                setLoading(false);
            }
        };
        fetchBook();
    }, [id]);

    const handleContactSeller = async () => {
        if (!currentUser) {
            navigate('/login');
            return;
        }

        try {
            const { data } = await api.post('/chats', { participantId: book.seller.id });
            navigate('/chat', { state: { chatId: data.data.id } });
        } catch (err) {
            console.error("Failed to create chat", err);
        }
    };

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
    );

    if (error || !book) return (
        <div className="min-h-screen flex flex-col items-center justify-center space-y-4">
            <p className="text-terracotta-500 font-medium">{error || "Livre non trouvé"}</p>
            <Link to="/books" className="text-primary-600 hover:underline">Retour au catalogue</Link>
        </div>
    );

    const isOwner = currentUser?.id === book.seller?.id;

    return (
        <div className="py-8 animate-in fade-in duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <Link to="/books" className="inline-flex items-center text-primary-400 hover:text-primary-800 mb-8 transition-colors">
                    <ArrowLeft className="h-4 w-4 mr-2" />
                    Retour au catalogue
                </Link>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24">
                    {/* Image Section */}
                    <motion.div
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6 }}
                        className="space-y-6"
                    >
                        <div className="bg-sand-100 rounded-[2rem] overflow-hidden shadow-2xl shadow-primary-900/10 aspect-[3/4.5] relative group border border-primary-100">
                            <img
                                src={book.images?.[0] || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=500'}
                                alt={book.title}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                            />
                        </div>
                    </motion.div>

                    {/* Info Section */}
                    <motion.div
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-10"
                    >
                        <div>
                            <div className="flex items-center space-x-3 mb-6">
                                {book.sold ? (
                                    <span className="px-4 py-1.5 bg-red-600 text-white rounded-full text-xs font-bold uppercase tracking-wider shadow-lg shadow-red-600/20">
                                        🚨 Livre Vendu
                                    </span>
                                ) : (
                                    <>
                                        <span className="px-4 py-1.5 bg-primary-100 text-primary-800 rounded-full text-xs font-bold uppercase tracking-wider">
                                            {book.category}
                                        </span>
                                        <span className="px-4 py-1.5 bg-sand-200 text-primary-800 rounded-full text-xs font-bold uppercase tracking-wider">
                                            {book.condition === 'LIKE_NEW' ? 'Comme neuf' : book.condition}
                                        </span>
                                    </>
                                )}
                            </div>
                            <h1 className="text-5xl sm:text-6xl font-serif font-black text-primary-900 leading-[0.9] mb-4 tracking-tight">{book.title}</h1>
                            <p className="text-2xl text-primary-500 font-serif italic">par {book.author}</p>
                        </div>

                        <div className="flex items-center space-x-1 text-terracotta-500">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={`h-5 w-5 ${i < 4 ? 'fill-current' : ''}`} />
                            ))}
                            <span className="text-primary-400 font-medium ml-2 text-sm">(4.0)</span>
                        </div>

                        <div className="prose prose-lg text-primary-600 leading-relaxed font-light">
                            <p>{book.description}</p>
                        </div>

                        <div className="border-t border-b border-primary-100 py-8 space-y-6">
                            <div className="flex items-center justify-between">
                                <div>
                                    <p className="text-xs text-primary-400 font-bold uppercase tracking-widest mb-1">Prix</p>
                                    <p className={`text-5xl font-sans font-bold ${book.sold ? 'text-gray-400 line-through' : 'text-primary-900'}`}>{book.price.toLocaleString()} <span className="text-lg text-primary-500 font-medium">FCFA</span></p>
                                </div>
                                <div className="flex space-x-3">
                                    <button className="p-4 rounded-full border border-primary-200 text-primary-500 hover:bg-terracotta-50 hover:text-terracotta-500 hover:border-terracotta-200 transition-all">
                                        <Heart className="h-6 w-6" />
                                    </button>
                                    <button className="p-4 rounded-full border border-primary-200 text-primary-500 hover:bg-primary-50 hover:text-primary-900 hover:border-primary-300 transition-all">
                                        <Share2 className="h-6 w-6" />
                                    </button>
                                </div>
                            </div>

                            <button 
                                disabled={book.sold}
                                className={`w-full py-5 rounded-full font-bold text-lg flex items-center justify-center space-x-3 transition-all ${
                                    book.sold 
                                    ? 'bg-gray-200 text-gray-500 cursor-not-allowed' 
                                    : 'bg-primary-900 text-sand-50 hover:bg-terracotta-500 shadow-xl shadow-primary-900/20 hover:-translate-y-1'
                                }`}
                            >
                                <ShoppingBag className="h-5 w-5" />
                                <span>{book.sold ? 'Indisponible' : 'Ajouter au panier'}</span>
                            </button>
                        </div>

                        {/* Seller Info */}
                        <div className="bg-white rounded-[2rem] p-8 border border-primary-100 shadow-sm">
                            <div className="flex items-center justify-between mb-6">
                                <div className="flex items-center space-x-5">
                                    <div className="relative">
                                        <div className="bg-sand-100 rounded-full h-14 w-14 flex items-center justify-center text-primary-700 overflow-hidden">
                                            {book.seller?.avatar ? (
                                                <img src={book.seller.avatar} alt="Seller" className="w-full h-full object-cover" />
                                            ) : (
                                                <User className="h-7 w-7" />
                                            )}
                                        </div>
                                        {book.seller?.stats?.isTrusted && (
                                            <div className="absolute -bottom-1 -right-1 bg-green-500 text-white rounded-full p-1 border-2 border-white" title="Vendeur Fiable">
                                                <ShieldCheck className="h-3 w-3" />
                                            </div>
                                        )}
                                    </div>
                                    <div>
                                        <p className="font-bold text-lg text-primary-900 flex items-center gap-2">
                                            {book.seller?.firstName} {book.seller?.lastName}
                                            {book.seller?.stats?.isTrusted && (
                                                <span className="text-[10px] bg-green-100 text-green-700 px-2 py-0.5 rounded-full uppercase tracking-widest font-bold">Fiable</span>
                                            )}
                                        </p>
                                        <div className="flex items-center text-xs text-primary-500 font-medium mt-1">
                                            <Star className="h-3 w-3 text-terracotta-500 fill-current mr-1" />
                                            <span>
                                                {book.seller?.stats?.rating > 0 ? book.seller.stats.rating : 'Nouveau'} 
                                                <span className="opacity-75 relative ml-1">({book.seller?.stats?.salesCount || 0} ventes)</span>
                                            </span>
                                            {book.seller?.city && (
                                                <>
                                                    <span className="mx-2">•</span>
                                                    <span>📍 {book.seller.city}</span>
                                                </>
                                            )}
                                        </div>
                                    </div>
                                </div>
                                <Link to={`/users/seller/${book.seller?.id}`} className="text-terracotta-500 font-bold hover:text-terracotta-600 text-sm tracking-wide uppercase border-b-2 border-terracotta-500/20 hover:border-terracotta-500 transition-all">
                                    Voir le profil
                                </Link>
                            </div>

                            {!isOwner && (
                                <button
                                    onClick={handleContactSeller}
                                    disabled={book.sold}
                                    className={`w-full py-3 px-6 border-2 rounded-xl font-bold transition-all flex items-center justify-center space-x-2 group ${
                                        book.sold 
                                        ? 'border-gray-200 text-gray-400 cursor-not-allowed hidden' // hidden if sold to avoid confusing buyer
                                        : 'border-primary-100 text-primary-700 hover:border-terracotta-500 hover:text-terracotta-600'
                                    }`}
                                >
                                    <MessageCircle className="h-5 w-5 group-hover:scale-110 transition-transform" />
                                    <span>Discuter avec le vendeur</span>
                                </button>
                            )}
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="flex items-start space-x-4 bg-primary-50/50 p-4 rounded-2xl">
                                <ShieldCheck className="h-6 w-6 text-primary-600 mt-0.5" />
                                <div>
                                    <h4 className="font-bold text-primary-900 text-sm mb-1">Paiement Sécurisé</h4>
                                    <p className="text-xs text-primary-500 leading-relaxed">Transactions cryptées et garanties.</p>
                                </div>
                            </div>
                            <div className="flex items-start space-x-4 bg-primary-50/50 p-4 rounded-2xl">
                                <Truck className="h-6 w-6 text-primary-600 mt-0.5" />
                                <div>
                                    <h4 className="font-bold text-primary-900 text-sm mb-1">Livraison Rapide</h4>
                                    <p className="text-xs text-primary-500 leading-relaxed">Expédition sous 24-48h.</p>
                                </div>
                            </div>
                        </div>

                    </motion.div>
                </div>
                
                {/* Similar Books Section */}
                {similarBooks.length > 0 && (
                    <div className="mt-32 pt-16 border-t border-primary-100">
                        <div className="flex items-center justify-between mb-10">
                            <div>
                                <h2 className="text-3xl font-serif font-black text-primary-900 mb-2">Livres Similaires</h2>
                                <p className="text-primary-500">D'autres ouvrages dans la catégorie <span className="font-bold text-terracotta-500">{book.category}</span></p>
                            </div>
                            <Link to={`/books?category=${book.category}`} className="hidden sm:inline-flex items-center text-primary-600 font-bold hover:text-terracotta-500 transition-colors">
                                Voir tout
                                <ArrowLeft className="h-4 w-4 ml-1 rotate-180" />
                            </Link>
                        </div>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
                            {similarBooks.map((b: any) => (
                                <div key={b.id} className="relative aspect-[3/4.5] group bg-sand-100 rounded-xl overflow-hidden shadow-sm border border-primary-100/50">
                                    <img 
                                        src={b.images?.[0] || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=500'} 
                                        alt={b.title} 
                                        className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${b.sold ? 'grayscale-[30%] opacity-75' : ''}`}
                                    />
                                    {b.sold && (
                                        <div className="absolute top-3 left-3 z-10">
                                            <span className="px-3 py-1 bg-red-600/90 text-xs font-bold uppercase text-white rounded-full">Vendu</span>
                                        </div>
                                    )}
                                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-primary-900/90 via-primary-900/40 to-transparent p-5 pt-12">
                                        <h3 className="text-white font-serif font-bold text-lg line-clamp-1 group-hover:text-terracotta-400 transition-colors">{b.title}</h3>
                                        <div className="flex items-center justify-between mt-1">
                                            <p className="text-sand-100 text-sm font-medium">{b.price.toLocaleString()} FCFA</p>
                                        </div>
                                    </div>
                                    <Link to={`/books/${b.id}`} className="absolute inset-0 z-20" />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
};

export default BookDetails;
