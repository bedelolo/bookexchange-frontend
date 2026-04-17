import React, { useEffect, useState } from 'react';
import { Package, TrendingUp, DollarSign, Loader2, Calendar } from 'lucide-react';
import api from '../services/api';
import { motion } from 'framer-motion';

const Dashboard: React.FC = () => {
    const [stats, setStats] = useState<any>(null);
    const [sales, setSales] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const [statsRes, salesRes] = await Promise.all([
                    api.get('/dashboard/stats'),
                    api.get('/dashboard/sales')
                ]);
                setStats(statsRes.data.data);
                setSales(salesRes.data.data);
            } catch (err) {
                console.error("Error fetching dashboard data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchData();
    }, []);

    if (loading) return (
        <div className="flex justify-center items-center h-screen bg-sand-50">
            <Loader2 className="h-12 w-12 text-terracotta-500 animate-spin" />
        </div>
    );

    return (
        <div className="space-y-12">
            <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                className="space-y-4"
            >
                <h1 className="text-4xl font-serif font-black text-primary-900">Tableau de bord</h1>
                <p className="text-primary-600 font-medium">Récapitulatif de votre activité de vendeur.</p>
            </motion.div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {[
                    { label: "Chiffre d'affaires", value: `${stats.totalRevenue.toLocaleString()} FCFA`, icon: DollarSign, color: "bg-primary-900 text-sand-50" },
                    { label: "Livres vendus", value: stats.totalItemsSold, icon: Package, color: "bg-terracotta-500 text-white" },
                    { label: "Annonces actives", value: stats.activeListings, icon: TrendingUp, color: "bg-white border border-primary-100 text-primary-900" },
                ].map((stat, i) => (
                    <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className={`${stat.color} p-8 rounded-[2rem] shadow-lg flex flex-col justify-between h-40`}
                    >
                        <div className="flex justify-between items-start">
                            <span className="font-bold text-sm uppercase tracking-wider opacity-80">{stat.label}</span>
                            <stat.icon className="h-6 w-6 opacity-80" />
                        </div>
                        <span className="text-4xl font-bold font-serif">{stat.value}</span>
                    </motion.div>
                ))}
            </div>

            {/* Recent Sales Table */}
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="bg-white rounded-[2rem] border border-primary-100 overflow-hidden shadow-sm"
            >
                <div className="p-8 border-b border-primary-100">
                    <h2 className="text-2xl font-serif font-bold text-primary-900">Historique des ventes</h2>
                </div>

                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead className="bg-primary-50 text-primary-600 font-bold text-xs uppercase tracking-wider">
                            <tr>
                                <th className="px-8 py-4">Livre</th>
                                <th className="px-8 py-4">Acheteur</th>
                                <th className="px-8 py-4">Date</th>
                                <th className="px-8 py-4">Prix</th>
                                <th className="px-8 py-4">Statut</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-primary-100">
                            {sales.length > 0 ? sales.map((sale) => (
                                <tr key={sale.id} className="hover:bg-sand-50 transition-colors">
                                    <td className="px-8 py-6">
                                        <div className="font-bold text-primary-900">{sale.book.title}</div>
                                        <div className="text-xs text-primary-500">{sale.book.author}</div>
                                    </td>
                                    <td className="px-8 py-6">
                                        <div className="flex items-center space-x-3">
                                            <div className="h-8 w-8 rounded-full bg-primary-200 flex items-center justify-center text-primary-700 font-bold text-xs">
                                                {sale.buyer.firstName[0]}{sale.buyer.lastName[0]}
                                            </div>
                                            <div>
                                                <div className="font-medium text-primary-900">{sale.buyer.firstName} {sale.buyer.lastName}</div>
                                                <div className="text-xs text-primary-500">{sale.buyer.email}</div>
                                            </div>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 text-sm text-primary-600">
                                        <div className="flex items-center space-x-2">
                                            <Calendar className="h-4 w-4 text-primary-400" />
                                            <span>{new Date(sale.date).toLocaleDateString()}</span>
                                        </div>
                                    </td>
                                    <td className="px-8 py-6 font-bold text-primary-900">
                                        {sale.price.toLocaleString()} FCFA
                                    </td>
                                    <td className="px-8 py-6">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide ${sale.status === 'COMPLETED' ? 'bg-green-100 text-green-700' :
                                                sale.status === 'PENDING' ? 'bg-amber-100 text-amber-700' :
                                                    'bg-gray-100 text-gray-700'
                                            }`}>
                                            {sale.status}
                                        </span>
                                    </td>
                                </tr>
                            )) : (
                                <tr>
                                    <td colSpan={5} className="px-8 py-12 text-center text-primary-500 font-medium">
                                        Aucune vente pour le moment.
                                    </td>
                                </tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </motion.div>
        </div>
    );
};

export default Dashboard;
