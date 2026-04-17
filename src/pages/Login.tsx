import React from 'react';
import { Mail, Lock, ArrowRight, Loader2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import api from '../services/api';

const Login: React.FC = () => {

    const [formData, setFormData] = React.useState({ email: '', password: '' });
    const [loading, setLoading] = React.useState(false);
    const [error, setError] = React.useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/login', formData);
            const { token, user } = response.data.data;

            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));

            window.location.href = '/';
        } catch (err: any) {
            setError(err.response?.data?.message || 'Identifiants invalides');
            setLoading(false);
        }
    };

    return (
        <div className="max-w-md mx-auto py-12 px-4 sm:px-0">
            <div className="bg-white rounded-[2.5rem] p-10 shadow-2xl shadow-primary-100 border border-gray-50 relative overflow-hidden">
                {/* Subtle decorative circles */}
                <div className="absolute -top-12 -right-12 w-32 h-32 bg-primary-50 rounded-full blur-2xl opacity-60" />
                <div className="absolute -bottom-12 -left-12 w-32 h-32 bg-primary-50 rounded-full blur-2xl opacity-60" />

                <div className="relative z-10 text-center space-y-2 mb-10">
                    <h1 className="text-3xl font-black text-gray-900">Bon retour !</h1>
                    <p className="text-gray-500">Heureux de vous revoir sur BookExchange.</p>
                </div>

                {error && (
                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-medium border border-red-100 animate-in slide-in-from-top-4">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
                    <div className="space-y-2">
                        <label className="text-sm font-bold text-gray-700 ml-1">Email</label>
                        <div className="relative group">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                            <input
                                type="email"
                                required
                                placeholder="votre@email.com"
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-900 font-medium"
                                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                            />
                        </div>
                    </div>

                    <div className="space-y-2">
                        <div className="flex justify-between items-center ml-1">
                            <label className="text-sm font-bold text-gray-700">Mot de passe</label>
                            <Link to="/forgot-password" className="text-xs text-primary-600 hover:text-primary-700 font-bold transition-colors">Oublié ?</Link>
                        </div>
                        <div className="relative group">
                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                            <input
                                type="password"
                                required
                                placeholder="••••••••"
                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-900 font-medium"
                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                            />
                        </div>
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-primary-600 text-white rounded-2xl py-4 font-black flex items-center justify-center space-x-2 hover:bg-primary-700 active:scale-[0.98] transition-all shadow-xl shadow-primary-100 disabled:opacity-70 group"
                    >
                        {loading ? <Loader2 className="h-5 w-5 animate-spin" /> : (
                            <>
                                <span>Se connecter</span>
                                <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                            </>
                        )}
                    </button>
                </form>

                <div className="mt-10 text-center">
                    <p className="text-gray-500 text-sm">
                        Pas encore de compte ?{' '}
                        <Link to="/register" className="text-primary-600 font-black hover:underline underline-offset-4 decoration-2">
                            S'inscrire gratuitement
                        </Link>
                    </p>
                </div>
            </div>
        </div>
    );
};

export default Login;
