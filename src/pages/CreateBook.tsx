import React, { useState, useRef, useCallback } from 'react';
import { Plus, Loader2, X, ImagePlus, AlertCircle } from 'lucide-react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

interface PreviewImage {
    file: File;
    previewUrl: string;
}

const CreateBook: React.FC = () => {
    const navigate = useNavigate();
    const fileInputRef = useRef<HTMLInputElement>(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [isDragging, setIsDragging] = useState(false);
    const [previewImages, setPreviewImages] = useState<PreviewImage[]>([]);

    const [formData, setFormData] = useState({
        title: '',
        author: '',
        description: '',
        price: '',
        condition: 'GOOD',
        category: 'Fiction',
    });

    const categories = ['Fiction', 'Business', 'Programmation', 'Histoire', 'Psychologie', 'Art', 'Sciences', 'Droit', 'Médecine'];
    const conditions = [
        { value: 'NEW', label: 'Neuf' },
        { value: 'LIKE_NEW', label: 'Comme neuf' },
        { value: 'GOOD', label: 'Bon état' },
        { value: 'FAIR', label: 'État correct' },
        { value: 'POOR', label: 'Abîmé' }
    ];

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const addFiles = useCallback((files: FileList | null) => {
        if (!files) return;

        const validTypes = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
        const maxSize = 5 * 1024 * 1024; // 5MB
        const newImages: PreviewImage[] = [];
        const errors: string[] = [];

        Array.from(files).forEach((file) => {
            if (previewImages.length + newImages.length >= 5) {
                errors.push('Maximum 5 photos autorisées.');
                return;
            }
            if (!validTypes.includes(file.type)) {
                errors.push(`${file.name} : type non supporté. Utilisez JPG, PNG ou WebP.`);
                return;
            }
            if (file.size > maxSize) {
                errors.push(`${file.name} : trop lourd (max 5 MB).`);
                return;
            }
            newImages.push({ file, previewUrl: URL.createObjectURL(file) });
        });

        if (errors.length > 0) {
            setError(errors.join(' '));
        } else {
            setError(null);
        }

        setPreviewImages((prev) => [...prev, ...newImages]);
    }, [previewImages]);

    const handleFileInput = (e: React.ChangeEvent<HTMLInputElement>) => {
        addFiles(e.target.files);
        // Reset input so the same file can be re-added after removal
        e.target.value = '';
    };

    const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(false);
        addFiles(e.dataTransfer.files);
    };

    const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
        e.preventDefault();
        setIsDragging(true);
    };

    const handleDragLeave = () => setIsDragging(false);

    const removeImage = (index: number) => {
        setPreviewImages((prev) => {
            URL.revokeObjectURL(prev[index].previewUrl);
            return prev.filter((_, i) => i !== index);
        });
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError(null);

        try {
            const form = new FormData();
            // Append text fields
            Object.entries(formData).forEach(([key, value]) => form.append(key, value));
            // Append image files
            previewImages.forEach(({ file }) => form.append('images', file));

            // Let Axios handle the FormData: the browser will set the correct
            // multipart boundary, and the interceptor in api.ts will add the token.
            await api.post('/books', form);

            navigate('/profile');
        } catch (err: any) {
            const raw = err?.response?.data;
            const message =
                raw?.message ||
                raw?.error ||
                err.message ||
                'Erreur lors de la publication.';
            setError(message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="py-12 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-10">
                    <h1 className="text-4xl font-black text-gray-900 tracking-tight mb-2">Vendre un livre</h1>
                    <p className="text-gray-500 text-lg">Donnez une seconde vie à vos lectures.</p>
                </div>

                <div className="bg-white rounded-[2rem] shadow-xl shadow-gray-100 p-8 sm:p-12 border border-gray-100">
                    <form onSubmit={handleSubmit} className="space-y-8">

                        {/* Error banner */}
                        {error && (
                            <div className="flex items-start gap-3 bg-red-50 border border-red-200 text-red-700 rounded-xl px-4 py-3 text-sm">
                                <AlertCircle className="h-5 w-5 flex-shrink-0 mt-0.5" />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Title & Author */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-900 uppercase tracking-wide">Titre du livre</label>
                                <input
                                    type="text"
                                    name="title"
                                    required
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium"
                                    placeholder="Ex: Père Riche Père Pauvre"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-900 uppercase tracking-wide">Auteur</label>
                                <input
                                    type="text"
                                    name="author"
                                    required
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium"
                                    placeholder="Ex: Robert T. Kiyosaki"
                                    onChange={handleChange}
                                />
                            </div>
                        </div>

                        {/* Price, Condition & Category */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-900 uppercase tracking-wide">Prix (FCFA)</label>
                                <input
                                    type="number"
                                    name="price"
                                    required
                                    min="0"
                                    className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium"
                                    placeholder="5000"
                                    onChange={handleChange}
                                />
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-900 uppercase tracking-wide">État</label>
                                <div className="relative">
                                    <select
                                        name="condition"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 appearance-none focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium"
                                        onChange={handleChange}
                                    >
                                        {conditions.map(c => <option key={c.value} value={c.value}>{c.label}</option>)}
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                                        <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-sm font-bold text-gray-900 uppercase tracking-wide">Catégorie</label>
                                <div className="relative">
                                    <select
                                        name="category"
                                        className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 appearance-none focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium"
                                        onChange={handleChange}
                                    >
                                        {categories.map(c => <option key={c} value={c}>{c}</option>)}
                                    </select>
                                    <div className="absolute inset-y-0 right-0 flex items-center px-4 pointer-events-none">
                                        <svg className="h-4 w-4 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Description */}
                        <div className="space-y-2">
                            <label className="text-sm font-bold text-gray-900 uppercase tracking-wide">Description</label>
                            <textarea
                                name="description"
                                rows={4}
                                className="w-full bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none transition-all font-medium resize-none"
                                placeholder="Décrivez l'état du livre, le résumé..."
                                onChange={handleChange}
                            />
                        </div>

                        {/* Image Upload */}
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <label className="text-sm font-bold text-gray-900 uppercase tracking-wide">
                                    Photos <span className="text-gray-400 normal-case font-normal">({previewImages.length}/5)</span>
                                </label>
                                {previewImages.length < 5 && (
                                    <button
                                        type="button"
                                        onClick={() => fileInputRef.current?.click()}
                                        className="text-sm font-semibold text-primary-600 hover:text-primary-700 flex items-center gap-1"
                                    >
                                        <ImagePlus className="h-4 w-4" />
                                        Ajouter
                                    </button>
                                )}
                            </div>

                            {/* Hidden file input */}
                            <input
                                ref={fileInputRef}
                                type="file"
                                id="book-images"
                                accept="image/jpeg,image/jpg,image/png,image/webp"
                                multiple
                                className="hidden"
                                onChange={handleFileInput}
                            />

                            {/* Drop zone */}
                            <div
                                onClick={() => previewImages.length < 5 && fileInputRef.current?.click()}
                                onDrop={handleDrop}
                                onDragOver={handleDragOver}
                                onDragLeave={handleDragLeave}
                                className={`border-2 border-dashed rounded-2xl transition-all ${isDragging
                                    ? 'border-primary-500 bg-primary-50 scale-[1.01]'
                                    : previewImages.length < 5
                                        ? 'border-gray-200 bg-gray-50 hover:border-primary-400 hover:bg-white cursor-pointer'
                                        : 'border-gray-100 bg-gray-50 cursor-default opacity-60'
                                    } ${previewImages.length > 0 ? 'p-4' : 'p-10'}`}
                            >
                                {previewImages.length === 0 ? (
                                    /* Empty state */
                                    <div className="flex flex-col items-center justify-center text-gray-400">
                                        <div className={`rounded-full p-4 mb-3 ${isDragging ? 'bg-primary-100 text-primary-500' : 'bg-gray-100'}`}>
                                            <ImagePlus className="h-8 w-8" />
                                        </div>
                                        <p className="font-bold text-gray-600">
                                            {isDragging ? 'Relâchez pour ajouter' : 'Cliquez ou glissez vos photos ici'}
                                        </p>
                                        <p className="text-xs mt-1">PNG, JPG, WebP — max 5 MB par photo — jusqu'à 5 photos</p>
                                    </div>
                                ) : (
                                    /* Image grid with previews */
                                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3">
                                        {previewImages.map((img, index) => (
                                            <div key={index} className="relative group aspect-square rounded-xl overflow-hidden">
                                                <img
                                                    src={img.previewUrl}
                                                    alt={`Photo ${index + 1}`}
                                                    className="w-full h-full object-cover"
                                                />
                                                {/* Remove button */}
                                                <button
                                                    type="button"
                                                    onClick={(e) => { e.stopPropagation(); removeImage(index); }}
                                                    className="absolute top-1 right-1 bg-black/60 hover:bg-black/80 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity"
                                                >
                                                    <X className="h-3 w-3" />
                                                </button>
                                                {index === 0 && (
                                                    <span className="absolute bottom-1 left-1 bg-primary-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-md">
                                                        Principale
                                                    </span>
                                                )}
                                            </div>
                                        ))}

                                        {/* Add more slot */}
                                        {previewImages.length < 5 && (
                                            <div
                                                onClick={(e) => { e.stopPropagation(); fileInputRef.current?.click(); }}
                                                className="aspect-square rounded-xl border-2 border-dashed border-gray-300 hover:border-primary-400 flex items-center justify-center cursor-pointer transition-colors"
                                            >
                                                <Plus className="h-6 w-6 text-gray-400" />
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="pt-4">
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-primary-600 hover:bg-primary-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-primary-200 transition-all active:scale-[0.98] flex items-center justify-center space-x-2 disabled:opacity-70 disabled:cursor-not-allowed"
                            >
                                {loading ? (
                                    <>
                                        <Loader2 className="h-5 w-5 animate-spin" />
                                        <span>Publication en cours...</span>
                                    </>
                                ) : (
                                    <>
                                        <Plus className="h-5 w-5" />
                                        <span>Publier l'annonce</span>
                                    </>
                                )}
                            </button>
                        </div>

                    </form>
                </div>
            </div>
        </div>
    );
};

export default CreateBook;
