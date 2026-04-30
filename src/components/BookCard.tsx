import React from 'react';
import { Heart, ShoppingBag, Eye, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface BookCardProps {
    id: string;
    title: string;
    author: string;
    price: number;
    condition: string;
    category: string;
    image?: string;
    sold?: boolean;
}

const BookCard: React.FC<BookCardProps> = ({ id, title, author, price, condition, image, category, sold }) => {
    return (
        <motion.div
            whileHover={!sold ? { y: -12, scale: 1.02 } : {}}
            transition={{ type: "spring", stiffness: 400, damping: 25 }}
            className={`group relative w-full rounded-[2rem] overflow-hidden bg-white/70 backdrop-blur-2xl border border-white/60 shadow-[0_8px_30px_rgb(0,0,0,0.04)] transition-all duration-500 ${!sold ? 'hover:shadow-[0_20px_40px_rgba(2,132,199,0.12)] hover:border-primary-100/50' : 'opacity-75 grayscale-[40%]'}`}
        >
            {/* Image Container with Glow Effect */}
            <div className="relative aspect-[3/4] overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 p-4">
                {/* Background ambient glow based on hover */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary-900/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 z-0"></div>
                
                <img
                    src={image || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=500'}
                    alt={title}
                    className="w-full h-full object-cover rounded-2xl shadow-xl relative z-10 transition-transform duration-700 group-hover:scale-[1.03] group-hover:-translate-y-1"
                />

                {/* Condition & Status Tag (Glassmorphism) */}
                <div className="absolute top-6 left-6 z-20 flex flex-col gap-2">
                    {sold ? (
                        <span className="px-3 py-1.5 bg-red-500/80 backdrop-blur-md text-[10px] font-black tracking-widest uppercase text-white rounded-full shadow-[0_4px_12px_rgba(239,68,68,0.3)] border border-white/20">
                            VENDU
                        </span>
                    ) : (
                        <span className="px-3 py-1.5 bg-white/60 backdrop-blur-md text-[10px] font-black tracking-widest uppercase text-primary-900 border border-white/40 rounded-full shadow-sm">
                            {condition === 'LIKE_NEW' ? 'COMME NEUF' : condition}
                        </span>
                    )}
                </div>

                {/* Hover Actions (Glassmorphism) */}
                {!sold && (
                    <div className="absolute inset-0 bg-primary-900/40 opacity-0 group-hover:opacity-100 transition-all duration-300 flex items-center justify-center gap-4 backdrop-blur-[2px] z-20">
                        <motion.button
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-3.5 bg-white/20 backdrop-blur-md border border-white/40 text-white rounded-full shadow-2xl hover:bg-red-500 hover:border-red-400 hover:text-white transition-all"
                        >
                            <Heart className="h-5 w-5 fill-current" />
                        </motion.button>
                        <Link to={`/books/${id}`}>
                            <motion.button
                                whileHover={{ scale: 1.15 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-3.5 bg-white/90 backdrop-blur-md border border-white/40 text-primary-900 rounded-full shadow-2xl hover:bg-primary-500 hover:text-white hover:border-primary-400 transition-all"
                            >
                                <Eye className="h-5 w-5" />
                            </motion.button>
                        </Link>
                    </div>
                )}
            </div>

            {/* Content Area */}
            <div className="p-6 flex flex-col space-y-4">
                <div className="space-y-1.5">
                    <div className="flex justify-between items-center">
                        <span className="text-[10px] font-black text-primary-600 uppercase tracking-widest bg-primary-50/80 px-2.5 py-1 rounded-lg">{category}</span>
                        <div className="flex items-center text-amber-400 bg-amber-50/50 px-2 py-0.5 rounded-md">
                            <Star className="h-3 w-3 fill-current" />
                            <span className="text-xs font-bold text-amber-600 ml-1">4.8</span>
                        </div>
                    </div>
                    <Link to={`/books/${id}`} className="block group/link pt-2">
                        <h3 className="text-xl font-bold text-gray-900 leading-tight line-clamp-1 group-hover/link:text-primary-600 transition-colors" style={{ fontFamily: 'Outfit, sans-serif' }}>
                            {title}
                        </h3>
                    </Link>
                    <p className="text-sm font-medium text-gray-500">{author}</p>
                </div>

                <div className="pt-4 border-t border-gray-100 flex items-center justify-between">
                    <span className={`font-black text-2xl tracking-tight ${sold ? 'text-gray-400 line-through' : 'text-gray-900'}`} style={{ fontFamily: 'Outfit, sans-serif' }}>
                        {price.toLocaleString()} <span className="text-sm font-bold text-gray-400">FCFA</span>
                    </span>
                    {!sold && (
                        <motion.button 
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            className="bg-gray-50 text-primary-600 p-2.5 rounded-[1rem] hover:bg-primary-600 hover:text-white hover:shadow-[0_8px_20px_rgba(2,132,199,0.3)] transition-all duration-300"
                        >
                            <ShoppingBag className="h-5 w-5" />
                        </motion.button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default BookCard;
