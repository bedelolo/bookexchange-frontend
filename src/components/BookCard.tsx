import React from 'react';
import { Heart, ShoppingBag, Eye } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

interface BookCardProps {
    id: string;
    title: string;
    author: string;
    price: number;
    condition: string;
    category: string;
    sold?: boolean;
}

const BookCard: React.FC<BookCardProps> = ({ id, title, author, price, condition, image, category, sold }) => {
    return (
        <motion.div
            whileHover={!sold ? { y: -8 } : {}}
            transition={{ type: "spring", stiffness: 300, damping: 20 }}
            className={`group relative w-full bg-white rounded-xl overflow-hidden shadow-sm transition-shadow duration-500 border border-primary-100/50 ${!sold ? 'hover:shadow-2xl hover:shadow-primary-900/10' : 'opacity-75 grayscale-[30%]'}`}
        >
            {/* Image Container with Overlay */}
            <div className="relative aspect-[3/4.5] overflow-hidden bg-sand-100">
                <img
                    src={image || 'https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=500'}
                    alt={title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                {/* Condition & Status Tag */}
                <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
                    {sold ? (
                        <span className="px-3 py-1 bg-red-600/90 backdrop-blur-md text-xs font-bold tracking-wider uppercase text-white rounded-full shadow-lg">
                            VENDU
                        </span>
                    ) : (
                        <span className="px-3 py-1 bg-white/90 backdrop-blur-md text-xs font-bold tracking-wider uppercase text-primary-900 border border-primary-100 rounded-full shadow-sm">
                            {condition === 'LIKE_NEW' ? 'Comme neuf' : condition}
                        </span>
                    )}
                </div>

                {/* Hover Actions */}
                {!sold && (
                    <div className="absolute inset-0 bg-primary-900/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4 backdrop-blur-sm">
                        <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            className="p-3 bg-white text-primary-900 rounded-full shadow-lg hover:text-terracotta-500 transition-colors"
                        >
                            <Heart className="h-5 w-5" />
                        </motion.button>
                        <Link to={`/books/${id}`}>
                            <motion.button
                                whileHover={{ scale: 1.1 }}
                                whileTap={{ scale: 0.9 }}
                                className="p-3 bg-white text-primary-900 rounded-full shadow-lg hover:text-primary-600 transition-colors"
                            >
                                <Eye className="h-5 w-5" />
                            </motion.button>
                        </Link>
                    </div>
                )}
            </div>

            {/* Content */}
            <div className="p-5 flex flex-col space-y-3">
                <div className="space-y-1">
                    <span className="text-xs font-bold text-terracotta-500 uppercase tracking-widest">{category}</span>
                    <Link to={`/books/${id}`} className="block">
                        <h3 className="text-xl font-serif font-bold text-primary-900 leading-tight line-clamp-1 group-hover:text-terracotta-500 transition-colors">
                            {title}
                        </h3>
                    </Link>
                    <p className="text-sm font-medium text-primary-400 group-hover:text-primary-600 transition-colors">{author}</p>
                </div>

                <div className="pt-3 border-t border-primary-50 flex items-center justify-between">
                    <span className={`font-sans font-bold text-lg ${sold ? 'text-gray-400 line-through' : 'text-primary-800'}`}>
                        {price.toLocaleString()} <span className="text-xs font-normal">FCFA</span>
                    </span>
                    {!sold && (
                        <button className="text-primary-800 p-2 rounded-full hover:bg-primary-50 transition-colors">
                            <ShoppingBag className="h-5 w-5" />
                        </button>
                    )}
                </div>
            </div>
        </motion.div>
    );
};

export default BookCard;
