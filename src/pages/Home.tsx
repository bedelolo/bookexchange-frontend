import React from 'react';
import { ArrowRight, Globe, BookOpen, ShieldCheck, Search, Star, Users, TrendingUp } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
    const navigate = useNavigate();

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        navigate('/books');
    };

    return (
        <div className="bg-[#FAF9F6] min-h-screen overflow-hidden selection:bg-terracotta-200 selection:text-terracotta-900">
            
            {/* HERO SECTION - Immersive & Extraordinary */}
            <section className="relative min-h-[95vh] flex items-center justify-center pt-24 pb-20 px-4 sm:px-6 lg:px-8">
                {/* Stunning Animated Background */}
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-[0.03] mix-blend-overlay"></div>
                    {/* Animated Blobs */}
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.2, 1],
                            rotate: [0, 90, 0],
                            x: [0, 50, 0],
                            y: [0, -50, 0]
                        }}
                        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                        className="absolute -top-[10%] -right-[10%] w-[50vw] h-[50vw] rounded-full bg-gradient-to-br from-terracotta-200/40 to-terracotta-400/20 blur-[100px] mix-blend-multiply"
                    />
                    <motion.div 
                        animate={{ 
                            scale: [1, 1.5, 1],
                            rotate: [0, -90, 0],
                            x: [0, -50, 0],
                            y: [0, 50, 0]
                        }}
                        transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                        className="absolute top-[20%] -left-[10%] w-[40vw] h-[40vw] rounded-full bg-gradient-to-br from-primary-200/40 to-primary-400/20 blur-[100px] mix-blend-multiply"
                    />
                    <div className="absolute bottom-0 left-0 w-full h-[30vh] bg-gradient-to-t from-[#FAF9F6] to-transparent z-10"></div>
                </div>

                <div className="relative z-20 max-w-5xl mx-auto text-center space-y-10">
                    
                    {/* Top Badge */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, ease: "easeOut" }}
                        className="inline-flex items-center space-x-3 bg-white/60 backdrop-blur-xl border border-white/80 shadow-lg px-5 py-2 rounded-full"
                    >
                        <span className="relative flex h-3 w-3">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-3 w-3 bg-terracotta-500"></span>
                        </span>
                        <span className="text-xs font-black tracking-[0.2em] uppercase text-primary-900 font-sans">La première bourse aux livres d'Afrique</span>
                    </motion.div>

                    {/* Massive Typography Hook */}
                    <motion.h1
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.1, ease: "easeOut" }}
                        className="text-5xl sm:text-7xl lg:text-[6.5rem] font-serif font-black text-primary-900 leading-[1.05] tracking-tight"
                    >
                        Donnez une <br className="hidden sm:block"/>
                        <span className="relative inline-block">
                            <span className="relative z-10 italic font-light text-terracotta-500 pr-4">seconde vie</span>
                            <span className="absolute bottom-2 left-0 w-full h-4 bg-sand-300/50 -rotate-2 -z-0"></span>
                        </span>
                        à vos livres.
                    </motion.h1>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                        className="text-xl sm:text-2xl text-primary-600 max-w-2xl mx-auto font-medium leading-relaxed font-sans"
                    >
                        Explorez des milliers d'ouvrages, vendez ceux que vous avez déjà lus, et connectez-vous avec des passionnés près de chez vous.
                    </motion.p>

                    {/* Premium Search Bar */}
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.5, ease: "easeOut" }}
                        className="max-w-2xl mx-auto relative group mt-12"
                    >
                        <div className="absolute -inset-1 bg-gradient-to-r from-terracotta-400 to-primary-400 rounded-full blur opacity-25 group-hover:opacity-50 transition duration-1000 group-hover:duration-200"></div>
                        <form onSubmit={handleSearch} className="relative flex flex-col sm:flex-row items-center bg-white rounded-3xl sm:rounded-full shadow-2xl p-2 sm:pl-6 gap-2 sm:gap-0">
                            <div className="flex items-center w-full px-4 sm:px-0">
                                <Search className="h-6 w-6 text-primary-400 flex-shrink-0" />
                                <input 
                                    type="text" 
                                    placeholder="Rechercher un titre, un auteur..." 
                                    className="w-full bg-transparent border-none focus:outline-none focus:ring-0 px-4 py-3 sm:py-4 text-base sm:text-lg text-primary-900 font-sans placeholder:text-primary-300"
                                />
                            </div>
                            <button type="submit" className="w-full sm:w-auto bg-primary-900 hover:bg-terracotta-500 text-white px-8 py-3 sm:py-4 rounded-2xl sm:rounded-full font-bold text-base sm:text-lg transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap">
                                <span>Chercher</span>
                                <ArrowRight className="h-5 w-5" />
                            </button>
                        </form>
                    </motion.div>

                    {/* Floating Stats Cards */}
                    <div className="absolute top-[20%] left-[5%] hidden xl:block">
                        <motion.div 
                            animate={{ y: [0, -15, 0] }}
                            transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-white/80 backdrop-blur-xl p-5 rounded-[2rem] shadow-2xl border border-white flex items-center gap-4 rotate-[-6deg]"
                        >
                            <div className="bg-sand-200 p-3 rounded-xl text-sand-800"><BookOpen className="h-6 w-6" /></div>
                            <div className="text-left">
                                <p className="text-2xl font-black font-serif text-primary-900">15k+</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-primary-500">Livres échangés</p>
                            </div>
                        </motion.div>
                    </div>

                    <div className="absolute bottom-[25%] right-[5%] hidden xl:block">
                        <motion.div 
                            animate={{ y: [0, 20, 0] }}
                            transition={{ duration: 7, repeat: Infinity, ease: "easeInOut" }}
                            className="bg-white/80 backdrop-blur-xl p-5 rounded-[2rem] shadow-2xl border border-white flex items-center gap-4 rotate-[4deg]"
                        >
                            <div className="bg-terracotta-100 p-3 rounded-xl text-terracotta-600"><Users className="h-6 w-6" /></div>
                            <div className="text-left">
                                <p className="text-2xl font-black font-serif text-primary-900">5,000</p>
                                <p className="text-[10px] font-bold uppercase tracking-widest text-primary-500">Lecteurs actifs</p>
                            </div>
                        </motion.div>
                    </div>

                </div>
            </section>

            {/* Scrolling Marquee - Premium */}
            <div className="bg-primary-900 py-6 overflow-hidden transform -rotate-2 origin-center scale-105 shadow-2xl border-y border-primary-800 relative z-30">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
                <div className="flex items-center space-x-12 animate-marquee whitespace-nowrap">
                    {[...Array(12)].map((_, i) => (
                        <div key={i} className="flex items-center space-x-8">
                            <span className="text-3xl lg:text-5xl font-serif italic text-primary-600 font-black tracking-tighter">ROMANS</span>
                            <Star className="h-4 w-4 text-terracotta-500 fill-terracotta-500" />
                            <span className="text-3xl lg:text-5xl font-sans font-black text-sand-200 uppercase tracking-tight">DÉVELOPPEMENT PERSONNEL</span>
                            <Star className="h-4 w-4 text-terracotta-500 fill-terracotta-500" />
                            <span className="text-3xl lg:text-5xl font-serif italic text-terracotta-400 font-black tracking-tighter">HISTOIRE</span>
                            <Star className="h-4 w-4 text-terracotta-500 fill-terracotta-500" />
                        </div>
                    ))}
                </div>
            </div>

            {/* Values Section - Glassmorphism & Depth */}
            <section className="py-32 px-4 max-w-7xl mx-auto relative z-20">
                <div className="text-center mb-20">
                    <h2 className="text-4xl lg:text-5xl font-serif font-black text-primary-900 mb-4">Pourquoi choisir BookExchange ?</h2>
                    <p className="text-lg text-primary-600 font-medium">Une plateforme pensée par des lecteurs, pour des lecteurs.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
                    {[
                        { 
                            icon: ShieldCheck, 
                            title: "Confiance Absolue", 
                            desc: "Chaque vendeur est évalué. Les paiements sont sécurisés et mis en attente jusqu'à la réception de votre livre.",
                            color: "bg-blue-50 text-blue-600"
                        },
                        { 
                            icon: Globe, 
                            title: "Proximité & Écologie", 
                            desc: "Trouvez des livres dans votre ville, réduisez l'empreinte carbone et favorisez l'économie circulaire locale.",
                            color: "bg-terracotta-50 text-terracotta-600"
                        },
                        { 
                            icon: TrendingUp, 
                            title: "Économies Garanties", 
                            desc: "Lisez plus, dépensez moins. Accédez à des milliers de références à une fraction de leur prix neuf.",
                            color: "bg-sand-100 text-sand-800"
                        },
                    ].map((item, i) => (
                        <motion.div 
                            key={i}
                            whileHover={{ y: -10 }}
                            className="group relative p-10 rounded-[3rem] bg-white border border-gray-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] hover:shadow-2xl hover:border-white transition-all duration-500 overflow-hidden"
                        >
                            <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gray-50 to-transparent rounded-bl-full -z-10 group-hover:scale-150 transition-transform duration-700"></div>
                            
                            <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-8 ${item.color} shadow-sm group-hover:scale-110 transition-transform duration-500`}>
                                <item.icon className="h-10 w-10" />
                            </div>
                            <h3 className="text-2xl font-sans font-black text-primary-900 mb-4">{item.title}</h3>
                            <p className="text-primary-600 leading-relaxed font-medium text-lg">
                                {item.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
