import React, { useState } from 'react';
import { Mail, Lock, User, Phone, ArrowRight, ArrowLeft, Loader2, ShoppingBag, BookOpen, CheckCircle2 } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';

type Role = 'BUYER' | 'SELLER';

const roleOptions: {
    value: Role;
    icon: React.ReactNode;
    title: string;
    subtitle: string;
    perks: string[];
    color: string;
    border: string;
    bg: string;
    iconBg: string;
}[] = [
    {
        value: 'BUYER',
        icon: <ShoppingBag className="h-8 w-8" />,
        title: 'Plutôt Acheteur',
        subtitle: 'Je cherche surtout à acheter (mais je peux aussi vendre)',
        perks: ['Accès à tout le catalogue', 'Commandes sécurisées', 'Vente ponctuelle possible'],
        color: 'text-blue-600',
        border: 'border-blue-500',
        bg: 'bg-blue-50',
        iconBg: 'bg-blue-100 text-blue-600',
    },
    {
        value: 'SELLER',
        icon: <BookOpen className="h-8 w-8" />,
        title: 'Plutôt Vendeur',
        subtitle: 'Je cherche surtout à vendre (mais je peux aussi acheter)',
        perks: ['Publier des annonces', 'Gérer mon catalogue', 'Possibilité d\'acheter'],
        color: 'text-terracotta-600',
        border: 'border-terracotta-500',
        bg: 'bg-orange-50',
        iconBg: 'bg-orange-100 text-terracotta-600',
    },
];

const Register: React.FC = () => {
    const navigate = useNavigate();
    const [step, setStep] = useState<1 | 2>(1);
    const [selectedRole, setSelectedRole] = useState<Role | null>(null);
    const [formData, setFormData] = useState({
        firstName: '',
        lastName: '',
        email: '',
        password: '',
        phone: '',
        city: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleRoleSelect = (role: Role) => {
        setSelectedRole(role);
    };

    const handleNextStep = () => {
        if (!selectedRole) return;
        setStep(2);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!selectedRole) return;
        setLoading(true);
        setError('');

        try {
            const response = await api.post('/auth/register', {
                ...formData,
                role: selectedRole,
            });
            const { token, user } = response.data.data;
            localStorage.setItem('token', token);
            localStorage.setItem('user', JSON.stringify(user));
            navigate('/');
        } catch (err: any) {
            const msg = err.response?.data?.message || err.message || 'Une erreur est survenue';
            setError(msg);
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center py-12 px-4 sm:px-0">
            <div className="w-full max-w-2xl">

                {/* Progress indicator */}
                <div className="flex items-center justify-center gap-3 mb-8">
                    {[1, 2].map((s) => (
                        <React.Fragment key={s}>
                            <div className={`flex items-center justify-center w-8 h-8 rounded-full text-sm font-bold transition-all duration-300 ${
                                s < step ? 'bg-primary-600 text-white' :
                                s === step ? 'bg-primary-800 text-white ring-4 ring-primary-100' :
                                'bg-gray-100 text-gray-400'
                            }`}>
                                {s < step ? <CheckCircle2 className="h-5 w-5" /> : s}
                            </div>
                            {s < 2 && (
                                <div className={`h-0.5 w-16 rounded-full transition-all duration-500 ${
                                    step > s ? 'bg-primary-600' : 'bg-gray-200'
                                }`} />
                            )}
                        </React.Fragment>
                    ))}
                </div>

                <div className="bg-white rounded-[2.5rem] shadow-2xl shadow-primary-100 border border-gray-50 relative overflow-hidden">
                    {/* Top gradient bar */}
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-primary-400 via-terracotta-400 to-primary-600" />

                    <div className="p-10 lg:p-12">

                        {/* ── STEP 1 : Role selection ── */}
                        {step === 1 && (
                            <div>
                                <div className="text-center space-y-2 mb-10">
                                    <h1 className="text-3xl font-black text-gray-900 tracking-tight">
                                        Bienvenue sur BookExchange
                                    </h1>
                                    <p className="text-gray-500">
                                        Commencez par choisir votre profil
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 mb-10">
                                    {roleOptions.map((opt) => {
                                        const isSelected = selectedRole === opt.value;
                                        return (
                                            <button
                                                key={opt.value}
                                                type="button"
                                                onClick={() => handleRoleSelect(opt.value)}
                                                className={`relative rounded-2xl border-2 p-6 text-left transition-all duration-200 hover:shadow-lg focus:outline-none group ${
                                                    isSelected
                                                        ? `${opt.border} ${opt.bg} shadow-lg scale-[1.02]`
                                                        : 'border-gray-200 bg-white hover:border-gray-300'
                                                }`}
                                            >
                                                {/* Selected checkmark */}
                                                {isSelected && (
                                                    <div className={`absolute top-4 right-4 ${opt.color}`}>
                                                        <CheckCircle2 className="h-5 w-5" />
                                                    </div>
                                                )}

                                                {/* Icon */}
                                                <div className={`inline-flex p-3 rounded-xl mb-4 transition-colors ${
                                                    isSelected ? opt.iconBg : 'bg-gray-100 text-gray-500 group-hover:bg-gray-200'
                                                }`}>
                                                    {opt.icon}
                                                </div>

                                                <h3 className={`text-lg font-black mb-1 ${isSelected ? opt.color : 'text-gray-900'}`}>
                                                    {opt.title}
                                                </h3>
                                                <p className="text-sm text-gray-500 mb-4">{opt.subtitle}</p>

                                                <ul className="space-y-1.5">
                                                    {opt.perks.map((perk) => (
                                                        <li key={perk} className="flex items-center gap-2 text-sm text-gray-600">
                                                            <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${isSelected ? opt.color.replace('text-', 'bg-') : 'bg-gray-300'}`} />
                                                            {perk}
                                                        </li>
                                                    ))}
                                                </ul>
                                            </button>
                                        );
                                    })}
                                </div>

                                <button
                                    type="button"
                                    disabled={!selectedRole}
                                    onClick={handleNextStep}
                                    className="w-full bg-primary-800 text-white rounded-2xl py-4 font-black flex items-center justify-center space-x-2 hover:bg-primary-900 active:scale-[0.98] transition-all shadow-xl shadow-primary-100 disabled:opacity-40 disabled:cursor-not-allowed group"
                                >
                                    <span>Continuer</span>
                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                </button>

                                <p className="text-center text-gray-500 text-sm mt-6">
                                    Déjà un compte ?{' '}
                                    <Link to="/login" className="text-primary-600 font-black hover:underline underline-offset-4 decoration-2">
                                        Se connecter
                                    </Link>
                                </p>
                            </div>
                        )}

                        {/* ── STEP 2 : Form fields ── */}
                        {step === 2 && (
                            <div>
                                <div className="flex items-center gap-3 mb-8">
                                    <button
                                        type="button"
                                        onClick={() => setStep(1)}
                                        className="p-2 rounded-full hover:bg-gray-100 text-gray-500 transition-colors"
                                    >
                                        <ArrowLeft className="h-5 w-5" />
                                    </button>
                                    <div>
                                        <h1 className="text-2xl font-black text-gray-900 tracking-tight">
                                            Créer votre compte
                                        </h1>
                                        <p className="text-sm text-gray-500 flex items-center gap-1.5 mt-0.5">
                                            Profil :
                                            <span className={`font-bold ${selectedRole === 'SELLER' ? 'text-terracotta-600' : 'text-blue-600'}`}>
                                                {selectedRole === 'SELLER' ? '📚 Vendeur' : '🛍️ Acheteur'}
                                            </span>
                                        </p>
                                    </div>
                                </div>

                                {error && (
                                    <div className="mb-6 p-4 bg-red-50 text-red-600 rounded-2xl text-sm font-medium border border-red-100">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                    {/* First Name */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 ml-1">Prénom</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                placeholder="Ex: John"
                                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-900 font-medium"
                                                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Last Name */}
                                    <div className="space-y-2">
                                        <label className="text-sm font-bold text-gray-700 ml-1">Nom</label>
                                        <div className="relative group">
                                            <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                                            <input
                                                type="text"
                                                required
                                                placeholder="Ex: Doe"
                                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-900 font-medium"
                                                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Email */}
                                    <div className="space-y-2 md:col-span-2">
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

                                    {/* Phone & City */}
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:col-span-2">
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 ml-1">Téléphone <span className="font-normal text-gray-400">(Optionnel)</span></label>
                                            <div className="relative group">
                                                <Phone className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                                                <input
                                                    type="tel"
                                                    placeholder="+229 00 00 00 00"
                                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-900 font-medium"
                                                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-sm font-bold text-gray-700 ml-1">Ville <span className="font-normal text-gray-400">(Optionnel)</span></label>
                                            <div className="relative group">
                                                <div className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors flex items-center justify-center">
                                                    📍
                                                </div>
                                                <input
                                                    type="text"
                                                    placeholder="Ex: Cotonou"
                                                    className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-900 font-medium"
                                                    onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                                                />
                                            </div>
                                        </div>
                                    </div>

                                    {/* Password */}
                                    <div className="space-y-2 md:col-span-2">
                                        <label className="text-sm font-bold text-gray-700 ml-1">Mot de passe</label>
                                        <div className="relative group">
                                            <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-primary-500 transition-colors" />
                                            <input
                                                type="password"
                                                required
                                                placeholder="8 caractères min."
                                                className="w-full bg-gray-50 border border-gray-100 rounded-2xl py-4 pl-12 pr-4 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:bg-white transition-all text-gray-900 font-medium"
                                                onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                                            />
                                        </div>
                                    </div>

                                    {/* Submit */}
                                    <div className="md:col-span-2 pt-2">
                                        <button
                                            type="submit"
                                            disabled={loading}
                                            className="w-full bg-primary-800 text-white rounded-2xl py-4 font-black flex items-center justify-center space-x-2 hover:bg-primary-900 active:scale-[0.98] transition-all shadow-xl shadow-primary-100 disabled:opacity-70 group"
                                        >
                                            {loading ? (
                                                <Loader2 className="h-5 w-5 animate-spin" />
                                            ) : (
                                                <>
                                                    <span>Créer mon compte</span>
                                                    <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                                                </>
                                            )}
                                        </button>
                                    </div>
                                </form>

                                <p className="text-center text-gray-500 text-sm mt-6">
                                    Déjà un compte ?{' '}
                                    <Link to="/login" className="text-primary-600 font-black hover:underline underline-offset-4 decoration-2">
                                        Se connecter ici
                                    </Link>
                                </p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
