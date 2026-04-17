import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Book, Heart, User, Menu, X, Plus, MessageSquare } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar: React.FC = () => {
    const [isScrolled, setIsScrolled] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const [isLoggedIn] = useState(!!localStorage.getItem('token'));
    const [user] = useState<any>(JSON.parse(localStorage.getItem('user') || 'null'));
    const isAdmin = user?.role === 'ADMIN';
    const location = useLocation();

    // Handle scroll effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false);
    }, [location]);

    const logout = () => {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    };

    const navLinks = [
        { name: 'Catalogue', path: '/books' },
        { name: 'Communauté', path: '/community' }, // Placeholder
    ];

    return (
        <>
            <motion.nav
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'py-4' : 'py-6'
                    }`}
            >
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div
                        className={`relative rounded-full px-6 py-4 flex items-center justify-between transition-all duration-300 ${isScrolled
                            ? 'bg-white/80 backdrop-blur-xl shadow-lg shadow-primary-900/5 border border-white/50'
                            : 'bg-transparent'
                            }`}
                    >
                        {/* Logo */}
                        <Link to="/" className="flex items-center space-x-2 group">
                            <div className="w-10 h-10 bg-primary-800 text-sand-100 rounded-full flex items-center justify-center transform group-hover:rotate-12 transition-transform duration-500">
                                <Book className="h-5 w-5" />
                            </div>
                            <span className="font-serif text-2xl font-bold tracking-tight text-primary-900">
                                BookExchange<span className="text-terracotta-500">.</span>
                            </span>
                        </Link>

                        {/* Desktop Nav */}
                        <div className="hidden md:flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-sm font-medium text-primary-700 hover:text-primary-900 tracking-wide relative group"
                                >
                                    {link.name}
                                    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-terracotta-500 transition-all duration-300 group-hover:w-full" />
                                </Link>
                            ))}
                        </div>

                        {/* Actions */}
                        <div className="hidden md:flex items-center space-x-4">
                            {isLoggedIn ? (
                                <>
                                    <Link
                                        to="/add-book"
                                        className="group bg-primary-800 hover:bg-primary-900 text-sand-50 px-5 py-2.5 rounded-full font-medium transition-all duration-300 flex items-center space-x-2 shadow-lg shadow-primary-900/20 hover:shadow-xl hover:-translate-y-0.5"
                                    >
                                        <Plus className="h-4 w-4" />
                                        <span>Vendre</span>
                                    </Link>

                                    {isAdmin && (
                                        <Link
                                            to="/admin"
                                            className="font-bold text-sm text-purple-600 hover:text-purple-800 bg-purple-50 px-4 py-2 rounded-full transition-colors ml-2"
                                        >
                                            Admin
                                        </Link>
                                    )}

                                    <div className="h-6 w-px bg-primary-200 mx-2" />

                                    <Link to="/chat" className="p-2 text-primary-600 hover:text-terracotta-500 transition-colors">
                                        <MessageSquare className="h-5 w-5" />
                                    </Link>
                                    <Link to="/favorites" className="p-2 text-primary-600 hover:text-terracotta-500 transition-colors">
                                        <Heart className="h-5 w-5" />
                                    </Link>
                                    <Link to="/profile" className="p-2 text-primary-600 hover:text-primary-900 transition-colors">
                                        <User className="h-5 w-5" />
                                    </Link>
                                </>
                            ) : (
                                <div className="flex items-center space-x-2">
                                    <Link to="/login" className="px-5 py-2.5 text-primary-800 font-bold hover:bg-primary-50 rounded-full transition-colors">
                                        Connexion
                                    </Link>
                                    <Link to="/register" className="px-5 py-2.5 bg-terracotta-500 hover:bg-terracotta-600 text-white font-bold rounded-full transition-all shadow-lg shadow-terracotta-500/30">
                                        Rejoindre
                                    </Link>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Button */}
                        <button
                            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                            className="md:hidden p-2 text-primary-800"
                        >
                            {isMobileMenuOpen ? <X /> : <Menu />}
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="fixed inset-0 z-40 bg-sand-50 pt-32 px-6 md:hidden"
                    >
                        <div className="flex flex-col space-y-6 text-center">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.name}
                                    to={link.path}
                                    className="text-2xl font-serif font-bold text-primary-900"
                                >
                                    {link.name}
                                </Link>
                            ))}
                            <div className="h-px bg-primary-100 w-full my-4" />
                            {isLoggedIn ? (
                                <>
                                    <Link to="/add-book" className="text-xl font-medium text-terracotta-500">Vendre un livre</Link>
                                    {isAdmin && <Link to="/admin" className="text-xl font-medium text-purple-600">Administration</Link>}
                                    <Link to="/profile" className="text-xl font-medium text-primary-800">Mon Profil</Link>
                                    <button onClick={logout} className="text-xl font-medium text-gray-500">Déconnexion</button>
                                </>
                            ) : (
                                <>
                                    <Link to="/login" className="text-xl font-medium text-primary-800">Connexion</Link>
                                    <Link to="/register" className="text-xl font-medium text-terracotta-500">Inscription</Link>
                                </>
                            )}
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default Navbar;
