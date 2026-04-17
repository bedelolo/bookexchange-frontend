import React from 'react';
import { ArrowRight, Globe, BookOpen, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Home: React.FC = () => {
    return (
        <div className="bg-sand-50 min-h-screen overflow-hidden">
            {/* Hero Section */}
            <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

                    {/* Typography */}
                    <div className="space-y-8 z-10">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6 }}
                            className="inline-flex items-center space-x-2 border border-primary-200 bg-white/50 backdrop-blur-sm px-4 py-1.5 rounded-full"
                        >
                            <span className="flex h-2 w-2 relative">
                                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-terracotta-400 opacity-75"></span>
                                <span className="relative inline-flex rounded-full h-2 w-2 bg-terracotta-500"></span>
                            </span>
                            <span className="text-xs font-bold tracking-widest uppercase text-primary-800">La référence du livre d'occasion</span>
                        </motion.div>

                        <motion.h1
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.1 }}
                            className="text-6xl lg:text-[5.5rem] font-serif font-black text-primary-900 leading-[0.9] tracking-tight"
                        >
                            Histoires <br />
                            <span className="italic font-light text-terracotta-500">partagées</span>, <br />
                            Vies enrichies.
                        </motion.h1>

                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.2 }}
                            className="text-xl text-primary-600 max-w-md leading-relaxed font-light"
                        >
                            Rejoignez le cercle des lecteurs passionnés. Achetez, vendez et échangez vos livres préférés dans un écosystème de confiance.
                        </motion.p>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.6, delay: 0.3 }}
                            className="flex flex-col sm:flex-row gap-4 pt-4"
                        >
                            <Link to="/books" className="group bg-primary-900 text-sand-50 px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-3 hover:bg-terracotta-500 transition-all duration-300 shadow-xl shadow-primary-900/20">
                                <span>Explorer la collection</span>
                                <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link to="/add-book" className="group bg-transparent border-2 border-primary-900 text-primary-900 px-8 py-4 rounded-full font-bold flex items-center justify-center space-x-2 hover:bg-primary-900 hover:text-sand-50 transition-all duration-300">
                                <span>Vendre un livre</span>
                            </Link>
                        </motion.div>
                    </div>

                    {/* Abstract Visual / Image */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative hidden lg:block"
                    >
                        <div className="absolute top-10 right-10 w-full h-full bg-terracotta-500/10 rounded-full blur-3xl -z-10" />

                        <div className="relative z-10 grid grid-cols-2 gap-4">
                            <div className="space-y-4 translate-y-12">
                                <img src="https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&q=80&w=400" className="rounded-t-[10rem] rounded-b-3xl shadow-2xl object-cover h-80 w-full" alt="Book 1" />
                                <img src="https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-xl object-cover h-48 w-full opacity-80" alt="Book 2" />
                            </div>
                            <div className="space-y-4">
                                <img src="https://images.unsplash.com/photo-1495446815901-a7297e633e8d?auto=format&fit=crop&q=80&w=400" className="rounded-3xl shadow-xl object-cover h-48 w-full opacity-80" alt="Book 3" />
                                <img src="https://images.unsplash.com/photo-1589829085413-56de8ae18c73?auto=format&fit=crop&q=80&w=400" className="rounded-b-[10rem] rounded-t-3xl shadow-2xl object-cover h-80 w-full" alt="Book 4" />
                            </div>
                        </div>

                        {/* Floating Badge */}
                        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/90 backdrop-blur-xl p-6 rounded-full shadow-2xl border border-white/50 animate-float">
                            <div className="text-center">
                                <span className="block text-3xl font-black text-primary-900 font-serif">15k+</span>
                                <span className="text-xs uppercase tracking-widest font-bold text-primary-500">Livres échangés</span>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Scrolling Marquee */}
            <div className="bg-primary-900 py-6 overflow-hidden transform -rotate-1 origin-left scale-105 border-y-4 border-terracotta-500">
                <div className="flex items-center space-x-12 animate-marquee whitespace-nowrap">
                    {[...Array(10)].map((_, i) => (
                        <div key={i} className="flex items-center space-x-8">
                            <span className="text-4xl font-serif italic text-primary-800 font-black tracking-tighter opacity-50">ROMANS</span>
                            <span className="text-sand-100 text-4xl font-sans font-bold uppercase tracking-widest">★</span>
                            <span className="text-4xl font-serif italic text-terracotta-500 font-black tracking-tighter">HISTOIRE</span>
                            <span className="text-sand-100 text-4xl font-sans font-bold uppercase tracking-widest">★</span>
                        </div>
                    ))}
                </div>
            </div>

            {/* Values Section */}
            <section className="py-32 px-4 max-w-7xl mx-auto">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {[
                        { icon: ShieldCheck, title: "Confiance Absolue", desc: "Transactions vérifiées et sécurisées." },
                        { icon: Globe, title: "Communauté Locale", desc: "Connectez-vous avec des lecteurs près de chez vous." },
                        { icon: BookOpen, title: "Catalogue Infini", desc: "Des milliers de références disponibles." },
                    ].map((item, i) => (
                        <div key={i} className="group p-8 rounded-[2rem] bg-white border border-primary-100 transition-all duration-500 hover:bg-primary-900 hover:text-white hover:-translate-y-2">
                            <div className="w-16 h-16 bg-sand-100 rounded-2xl flex items-center justify-center mb-6 text-primary-900 group-hover:bg-white/10 group-hover:text-white transition-colors">
                                <item.icon className="h-8 w-8" />
                            </div>
                            <h3 className="text-2xl font-serif font-bold mb-4">{item.title}</h3>
                            <p className="text-primary-500 group-hover:text-primary-200 leading-relaxed font-medium">
                                {item.desc}
                            </p>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default Home;
