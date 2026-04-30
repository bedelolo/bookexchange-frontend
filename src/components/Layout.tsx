import React from 'react';
import Navbar from './Navbar';
import { Link } from 'react-router-dom';
import LiveChatWidget from './LiveChatWidget';

interface LayoutProps {
    children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
    return (
        <div className="min-h-screen bg-sand-50 text-primary-900 font-sans selection:bg-terracotta-200 selection:text-primary-900">
            <Navbar />

            <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12 animate-in fade-in duration-700">
                {children}
            </main>

            <footer className="bg-primary-900 text-sand-50 mt-20 pt-16 pb-8 rounded-t-[3rem]">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-4 gap-12">
                    <div className="space-y-6">
                        <div className="space-y-2">
                            <h3 className="text-2xl font-serif font-black text-sand-50">BookExchange.</h3>
                            <p className="text-sm text-primary-200 max-w-xs leading-relaxed">
                                La référence communautaire pour donner une seconde vie à vos lectures.
                            </p>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-serif font-bold text-sand-50 mb-6 text-lg">Explorer</h4>
                        <ul className="space-y-4 text-sm text-primary-200">
                            <li><Link to="/books" className="hover:text-terracotta-400 transition-colors">Catalogue</Link></li>
                            <li><Link to="/categories" className="hover:text-terracotta-400 transition-colors">Collections</Link></li>
                            <li><Link to="/faq" className="hover:text-terracotta-400 transition-colors">Centre d'aide (FAQ)</Link></li>
                            <li><Link to="/about" className="hover:text-terracotta-400 transition-colors">À propos</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif font-bold text-sand-50 mb-6 text-lg">Participer</h4>
                        <ul className="space-y-4 text-sm text-primary-200">
                            <li><Link to="/add-book" className="hover:text-terracotta-400 transition-colors">Vendre un livre</Link></li>
                            <li><Link to="/register" className="hover:text-terracotta-400 transition-colors">Créer un compte</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-serif font-bold text-sand-50 mb-6 text-lg">Newsletter</h4>
                        <div className="flex flex-col space-y-4">
                            <input
                                type="email"
                                placeholder="votre@email.com"
                                className="bg-primary-800 border border-primary-700 text-sand-50 rounded-xl px-4 py-3 placeholder-primary-500 focus:outline-none focus:ring-2 focus:ring-terracotta-500"
                            />
                            <button className="bg-terracotta-500 text-white font-bold py-3 rounded-xl hover:bg-terracotta-600 transition-colors">
                                S'inscrire
                            </button>
                        </div>
                    </div>
                </div>

                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 pt-8 border-t border-primary-800 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0 text-sm text-primary-400">
                    <p>© 2024 BookExchange. Fait avec passion.</p>
                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-sand-50 transition-colors">Mentions légales</a>
                        <a href="#" className="hover:text-sand-50 transition-colors">Confidentialité</a>
                    </div>
                </div>
            </footer>
            
            {/* Floating Live Chat */}
            <LiveChatWidget />
        </div>
    );
};

export default Layout;
