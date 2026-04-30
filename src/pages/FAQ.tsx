import React, { useState } from 'react';
import { HelpCircle, ChevronDown, ShoppingBag, BookOpen, CreditCard, User, MessageCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const faqCategories = [
    { id: 'general', name: 'Général', icon: HelpCircle },
    { id: 'buy', name: 'Acheter', icon: ShoppingBag },
    { id: 'sell', name: 'Vendre', icon: BookOpen },
    { id: 'payment', name: 'Paiement & KKiaPay', icon: CreditCard },
    { id: 'account', name: 'Mon Compte', icon: User },
];

const faqs = [
    {
        id: 1,
        category: 'general',
        question: "Qu'est-ce que BookExchange ?",
        answer: "BookExchange est la première plateforme communautaire dédiée à l'achat, la vente et l'échange de livres d'occasion. Notre mission est de donner une seconde vie aux livres tout en permettant aux lecteurs de faire des économies et de se rencontrer."
    },
    {
        id: 2,
        category: 'buy',
        question: "Comment puis-je acheter un livre ?",
        answer: "Il vous suffit de rechercher un livre via notre barre de recherche ou notre catalogue. Une fois le livre trouvé, cliquez sur 'Acheter', choisissez votre méthode de paiement (KKiaPay ou paiement à la livraison si disponible) et finalisez la transaction."
    },
    {
        id: 3,
        category: 'sell',
        question: "Comment vendre mes anciens livres ?",
        answer: "Connectez-vous à votre compte, cliquez sur 'Vendre un livre' dans le menu. Remplissez les informations du livre (Titre, Auteur, ISBN, état, prix) et ajoutez quelques photos. Votre annonce sera visible par toute la communauté instantanément."
    },
    {
        id: 4,
        category: 'payment',
        question: "Les paiements via KKiaPay sont-ils sécurisés ?",
        answer: "Absolument. Nous utilisons l'API officielle de KKiaPay qui chiffre et sécurise l'intégralité de la transaction de bout en bout. BookExchange ne stocke aucune information bancaire ou de mobile money."
    },
    {
        id: 5,
        category: 'payment',
        question: "Quand le vendeur est-il payé ?",
        answer: "Pour vous protéger, l'argent est conservé de manière sécurisée par notre plateforme lors de l'achat. Le vendeur ne reçoit les fonds sur son compte que lorsque vous avez confirmé la bonne réception et la conformité du livre."
    },
    {
        id: 6,
        category: 'sell',
        question: "Y a-t-il des frais de commission ?",
        answer: "La publication d'une annonce est 100% gratuite. Nous prélevons uniquement une infime commission de 5% sur le prix de vente final pour couvrir les frais de transaction sécurisée et d'hébergement de la plateforme."
    },
    {
        id: 7,
        category: 'account',
        question: "Puis-je modifier les informations de mon profil ?",
        answer: "Oui, rendez-vous dans la section 'Profil' de votre espace personnel. Vous pourrez y modifier votre photo, votre bio, ainsi que votre ville pour faciliter les remises en main propre."
    }
];

const FAQ: React.FC = () => {
    const [activeCategory, setActiveCategory] = useState('general');
    const [openQuestions, setOpenQuestions] = useState<number[]>([1]); // First question open by default

    const toggleQuestion = (id: number) => {
        setOpenQuestions(prev => 
            prev.includes(id) ? prev.filter(qId => qId !== id) : [...prev, id]
        );
    };

    const filteredFaqs = faqs.filter(faq => faq.category === activeCategory);

    return (
        <div className="bg-[#FAF9F6] min-h-screen pb-24 selection:bg-terracotta-200 selection:text-primary-900">
            {/* Hero Header */}
            <div className="relative bg-primary-900 pt-32 pb-20 px-4 sm:px-6 lg:px-8 overflow-hidden rounded-b-[3rem] lg:rounded-b-[5rem] z-10 shadow-2xl">
                <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]"></div>
                <div className="absolute top-0 right-0 w-[40vw] h-[40vw] bg-terracotta-500/20 rounded-full blur-[80px] -translate-y-1/2 translate-x-1/3"></div>
                <div className="absolute bottom-0 left-0 w-[30vw] h-[30vw] bg-sand-300/20 rounded-full blur-[80px] translate-y-1/2 -translate-x-1/3"></div>

                <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center justify-center p-4 bg-white/10 backdrop-blur-md rounded-2xl border border-white/20 mb-2 shadow-lg"
                    >
                        <HelpCircle className="h-8 w-8 text-terracotta-400" />
                    </motion.div>
                    <motion.h1 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-4xl md:text-6xl font-black text-white font-serif tracking-tight"
                    >
                        Comment pouvons-nous <span className="text-terracotta-400 italic font-light">vous aider ?</span>
                    </motion.h1>
                    <motion.p 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="text-xl text-primary-200 max-w-2xl mx-auto font-medium"
                    >
                        Parcourez notre Foire Aux Questions pour trouver toutes les réponses concernant l'achat, la vente et la sécurité sur BookExchange.
                    </motion.p>
                </div>
            </div>

            <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-20">
                {/* Category Selector (Glassmorphism over the edge) */}
                <motion.div 
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 }}
                    className="bg-white/80 backdrop-blur-xl p-4 rounded-3xl shadow-[0_20px_50px_rgba(15,31,31,0.1)] border border-white flex flex-wrap gap-2 justify-center lg:justify-between"
                >
                    {faqCategories.map((category) => (
                        <button
                            key={category.id}
                            onClick={() => {
                                setActiveCategory(category.id);
                                setOpenQuestions([]);
                            }}
                            className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all duration-300 ${
                                activeCategory === category.id
                                    ? 'bg-primary-900 text-white shadow-xl scale-105'
                                    : 'bg-gray-50 text-gray-600 hover:bg-gray-100 hover:text-primary-900'
                            }`}
                        >
                            <category.icon className={`h-5 w-5 ${activeCategory === category.id ? 'text-terracotta-400' : ''}`} />
                            <span style={{ fontFamily: 'Outfit, sans-serif' }}>{category.name}</span>
                        </button>
                    ))}
                </motion.div>

                {/* FAQ Accordion */}
                <div className="mt-16 max-w-3xl mx-auto space-y-4">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={activeCategory}
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-4"
                        >
                            {filteredFaqs.length > 0 ? (
                                filteredFaqs.map((faq) => {
                                    const isOpen = openQuestions.includes(faq.id);
                                    return (
                                        <div 
                                            key={faq.id} 
                                            className={`bg-white rounded-3xl border transition-all duration-300 overflow-hidden ${
                                                isOpen ? 'border-primary-200 shadow-[0_15px_40px_rgba(15,31,31,0.08)]' : 'border-gray-100 shadow-sm hover:border-primary-100 hover:shadow-md'
                                            }`}
                                        >
                                            <button 
                                                onClick={() => toggleQuestion(faq.id)}
                                                className="w-full px-5 py-5 sm:px-8 sm:py-6 flex items-center justify-between text-left focus:outline-none"
                                            >
                                                <h3 className={`text-lg sm:text-xl font-bold font-sans tracking-tight transition-colors ${isOpen ? 'text-primary-900' : 'text-gray-700'}`}>
                                                    {faq.question}
                                                </h3>
                                                <div className={`flex-shrink-0 ml-4 p-2 rounded-full transition-colors ${isOpen ? 'bg-primary-50 text-terracotta-500' : 'bg-gray-50 text-gray-400'}`}>
                                                    <ChevronDown className={`h-5 w-5 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
                                                </div>
                                            </button>
                                            
                                            <AnimatePresence>
                                                {isOpen && (
                                                    <motion.div
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        transition={{ duration: 0.3 }}
                                                    >
                                                        <div className="px-5 pb-5 sm:px-8 sm:pb-6 text-primary-600 font-medium leading-relaxed border-t border-gray-50 pt-4 text-sm sm:text-base">
                                                            {faq.answer}
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    );
                                })
                            ) : (
                                <div className="text-center py-12 bg-white rounded-3xl border border-dashed border-gray-200">
                                    <p className="text-gray-500 font-medium">Bientôt de nouvelles questions pour cette catégorie.</p>
                                </div>
                            )}
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Call to action -> Live Chat */}
                <motion.div 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mt-20 max-w-3xl mx-auto bg-gradient-to-br from-terracotta-500 to-terracotta-600 rounded-[3rem] p-10 text-center shadow-2xl relative overflow-hidden"
                >
                    <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full blur-3xl translate-x-1/2 -translate-y-1/2"></div>
                    <div className="relative z-10 flex flex-col items-center">
                        <div className="bg-white/20 p-4 rounded-2xl mb-6 backdrop-blur-md border border-white/30">
                            <MessageCircle className="h-10 w-10 text-white" />
                        </div>
                        <h3 className="text-3xl font-black text-white font-serif mb-4">Vous ne trouvez pas votre réponse ?</h3>
                        <p className="text-terracotta-100 font-medium mb-8 max-w-md mx-auto">
                            Notre équipe de support est là pour vous accompagner. Utilisez le bouton flottant en bas à droite pour discuter avec nous en direct.
                        </p>
                    </div>
                </motion.div>

            </div>
        </div>
    );
};

export default FAQ;
