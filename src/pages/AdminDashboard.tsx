import React, { useEffect, useState } from 'react';
import { Users, BookOpen, ShoppingBag, Banknote, ShieldAlert } from 'lucide-react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

const AdminDashboard: React.FC = () => {
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const { data } = await api.get('/admin/stats');
                setStats(data.data);
            } catch (err: any) {
                if (err.response?.status === 403) {
                    navigate('/'); // Not an admin
                }
                console.error("Failed to load admin stats", err);
            } finally {
                setLoading(false);
            }
        };

        fetchStats();
    }, [navigate]);

    if (loading) return (
        <div className="min-h-screen flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-primary-600"></div>
        </div>
    );

    if (!stats) return <div className="text-center py-20 text-red-500">Erreur de chargement.</div>;

    const { overview, recentBooks, recentUsers } = stats;

    return (
        <div className="py-8 animate-in fade-in duration-500">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-8">
                    <h1 className="text-4xl font-serif font-black text-primary-900 mb-2">Panel Administrateur</h1>
                    <p className="text-primary-500">Vue globale sur l'activité de BookExchange</p>
                </div>

                {/* Stat Cards */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
                    <div className="bg-white rounded-2xl p-6 border border-primary-100 shadow-sm flex items-center space-x-4">
                        <div className="bg-blue-100 p-4 rounded-xl text-blue-600">
                            <Users className="h-8 w-8" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-primary-400 uppercase tracking-wider mb-1">Membres</p>
                            <p className="text-3xl font-black text-primary-900">{overview.totalUsers}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 border border-primary-100 shadow-sm flex items-center space-x-4">
                        <div className="bg-terracotta-100 p-4 rounded-xl text-terracotta-600">
                            <BookOpen className="h-8 w-8" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-primary-400 uppercase tracking-wider mb-1">Livres (Vendus: {overview.totalSoldBooks})</p>
                            <p className="text-3xl font-black text-primary-900">{overview.totalBooks}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 border border-primary-100 shadow-sm flex items-center space-x-4">
                        <div className="bg-green-100 p-4 rounded-xl text-green-600">
                            <ShoppingBag className="h-8 w-8" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-primary-400 uppercase tracking-wider mb-1">Commandes</p>
                            <p className="text-3xl font-black text-primary-900">{overview.totalOrders}</p>
                        </div>
                    </div>

                    <div className="bg-white rounded-2xl p-6 border border-primary-100 shadow-sm flex items-center space-x-4">
                        <div className="bg-purple-100 p-4 rounded-xl text-purple-600">
                            <Banknote className="h-8 w-8" />
                        </div>
                        <div>
                            <p className="text-sm font-bold text-primary-400 uppercase tracking-wider mb-1">Volume des Ventes</p>
                            <p className="text-3xl font-black text-primary-900">{overview.totalRevenue.toLocaleString()} <span className="text-lg text-primary-400">FCFA</span></p>
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Recent Users */}
                    <div className="bg-white rounded-[2rem] border border-primary-100 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-primary-100">
                            <h2 className="text-xl font-bold text-primary-900">Derniers Inscrits</h2>
                        </div>
                        <div className="p-0 overflow-x-auto flex-1">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-sand-50/50 text-xs uppercase tracking-wider text-primary-400 border-b border-primary-100">
                                        <th className="px-6 py-4 font-bold">Utilisateur</th>
                                        <th className="px-6 py-4 font-bold">Rôle</th>
                                        <th className="px-6 py-4 font-bold">Date</th>
                                        <th className="px-6 py-4 font-bold text-right">Action</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentUsers.map((user: any) => (
                                        <tr key={user.id} className="border-b border-primary-50 last:border-0 hover:bg-sand-50/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-primary-900">{user.firstName} {user.lastName}</p>
                                                <p className="text-xs text-primary-500">{user.email}</p>
                                            </td>
                                            <td className="px-6 py-4">
                                                <span className={`px-3 py-1 rounded-full text-xs font-bold ${
                                                    user.role === 'ADMIN' ? 'bg-purple-100 text-purple-700' :
                                                    user.role === 'SELLER' ? 'bg-terracotta-100 text-terracotta-700' :
                                                    'bg-blue-100 text-blue-700'
                                                }`}>
                                                    {user.role}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-primary-600">
                                                {new Date(user.createdAt).toLocaleDateString()}
                                            </td>
                                            <td className="px-6 py-4 text-right">
                                                {user.role !== 'ADMIN' && (
                                                    <button className="text-red-500 hover:text-red-700 bg-red-50 p-2 rounded-lg" title="Bannir">
                                                        <ShieldAlert className="h-4 w-4" />
                                                    </button>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    {/* Recent Books */}
                    <div className="bg-white rounded-[2rem] border border-primary-100 shadow-sm overflow-hidden flex flex-col">
                        <div className="p-6 border-b border-primary-100">
                            <h2 className="text-xl font-bold text-primary-900">Derniers Livres Publiés</h2>
                        </div>
                        <div className="p-0 overflow-x-auto flex-1">
                            <table className="w-full text-left border-collapse">
                                <thead>
                                    <tr className="bg-sand-50/50 text-xs uppercase tracking-wider text-primary-400 border-b border-primary-100">
                                        <th className="px-6 py-4 font-bold">Livre</th>
                                        <th className="px-6 py-4 font-bold">Vendeur</th>
                                        <th className="px-6 py-4 font-bold">Statut</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {recentBooks.map((book: any) => (
                                        <tr key={book.id} className="border-b border-primary-50 last:border-0 hover:bg-sand-50/30 transition-colors">
                                            <td className="px-6 py-4">
                                                <p className="font-bold text-primary-900 line-clamp-1">{book.title}</p>
                                                <p className="text-xs text-primary-500">{book.price.toLocaleString()} FCFA</p>
                                            </td>
                                            <td className="px-6 py-4 text-sm font-medium text-primary-700">
                                                {book.seller?.firstName} {book.seller?.lastName}
                                            </td>
                                            <td className="px-6 py-4">
                                                {book.sold ? (
                                                    <span className="px-2 py-1 bg-red-100 text-red-600 text-xs font-bold rounded">Vendu</span>
                                                ) : (
                                                    <span className="px-2 py-1 bg-green-100 text-green-600 text-xs font-bold rounded">Disponible</span>
                                                )}
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
