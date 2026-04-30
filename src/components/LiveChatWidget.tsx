import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, User, Bot, Paperclip } from 'lucide-react';

const LiveChatWidget: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [message, setMessage] = useState('');
    const [messages, setMessages] = useState([
        { id: 1, text: "Bonjour ! Bienvenue sur BookExchange. Comment puis-je vous aider aujourd'hui ?", sender: "bot", time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
    ]);
    const messagesEndRef = useRef<HTMLDivElement>(null);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(() => {
        scrollToBottom();
    }, [messages, isOpen]);

    const handleSend = (e: React.FormEvent) => {
        e.preventDefault();
        if (!message.trim()) return;

        // Add user message
        const newMsg = { id: Date.now(), text: message, sender: "user", time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) };
        setMessages(prev => [...prev, newMsg]);
        setMessage('');

        // Simulate bot response
        setTimeout(() => {
            setMessages(prev => [...prev, { 
                id: Date.now() + 1, 
                text: "Notre équipe a bien reçu votre message. Un agent du support vous répondra d'ici quelques instants. En attendant, n'hésitez pas à consulter notre FAQ.", 
                sender: "bot", 
                time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) 
            }]);
        }, 1000);
    };

    return (
        <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 flex flex-col items-end">
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 20, scale: 0.95 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 20, scale: 0.95 }}
                        transition={{ duration: 0.3, type: "spring", stiffness: 300, damping: 25 }}
                        className="mb-4 w-[calc(100vw-32px)] sm:w-[400px] h-[calc(100vh-120px)] sm:h-[550px] max-h-[600px] bg-white/95 backdrop-blur-2xl rounded-3xl shadow-[0_20px_60px_rgba(15,31,31,0.2)] border border-primary-100 flex flex-col overflow-hidden"
                    >
                        {/* Header */}
                        <div className="bg-gradient-to-r from-primary-800 to-primary-900 p-5 flex items-center justify-between shadow-md relative z-10">
                            <div className="flex items-center gap-3">
                                <div className="relative">
                                    <div className="w-12 h-12 bg-white/10 rounded-full flex items-center justify-center border border-white/20 shadow-inner">
                                        <Bot className="h-6 w-6 text-terracotta-400" />
                                    </div>
                                    <div className="absolute bottom-0 right-0 w-3.5 h-3.5 bg-green-500 rounded-full border-2 border-primary-900"></div>
                                </div>
                                <div>
                                    <h3 className="text-white font-bold font-sans text-lg tracking-tight" style={{ fontFamily: 'Outfit, sans-serif' }}>Support Client</h3>
                                    <p className="text-primary-200 text-xs flex items-center gap-1.5 font-medium">
                                        <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse"></span>
                                        En ligne - Temps de réponse: 2 min
                                    </p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsOpen(false)}
                                className="text-primary-200 hover:text-white p-2 rounded-full hover:bg-white/10 transition-colors"
                            >
                                <X className="h-5 w-5" />
                            </button>
                        </div>

                        {/* Chat Area */}
                        <div className="flex-1 p-5 overflow-y-auto bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] bg-primary-50/20 flex flex-col gap-5">
                            {messages.map((msg) => (
                                <motion.div 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    key={msg.id} 
                                    className={`flex gap-3 max-w-[85%] ${msg.sender === 'user' ? 'self-end flex-row-reverse' : 'self-start'}`}
                                >
                                    <div className={`w-8 h-8 rounded-full flex-shrink-0 flex items-center justify-center mt-auto mb-5 shadow-sm ${msg.sender === 'user' ? 'bg-primary-600 text-white' : 'bg-white border border-gray-100 text-terracotta-500'}`}>
                                        {msg.sender === 'user' ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
                                    </div>
                                    <div className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}>
                                        <div className={`px-4 py-3 rounded-2xl ${
                                            msg.sender === 'user' 
                                            ? 'bg-primary-600 text-white rounded-br-sm shadow-md shadow-primary-600/20' 
                                            : 'bg-white text-gray-800 rounded-bl-sm shadow-[0_2px_10px_rgba(0,0,0,0.03)] border border-gray-100'
                                        }`}>
                                            <p className="text-[15px] leading-relaxed">{msg.text}</p>
                                        </div>
                                        <span className="text-[10px] text-gray-400 mt-1 px-1 font-medium">{msg.time}</span>
                                    </div>
                                </motion.div>
                            ))}
                            <div ref={messagesEndRef} />
                        </div>

                        {/* Input Area */}
                        <div className="p-4 bg-white border-t border-gray-100">
                            <form onSubmit={handleSend} className="flex items-center gap-2">
                                <button type="button" className="p-2.5 text-gray-400 hover:text-primary-500 hover:bg-primary-50 rounded-full transition-all">
                                    <Paperclip className="h-5 w-5" />
                                </button>
                                <input 
                                    type="text" 
                                    value={message}
                                    onChange={(e) => setMessage(e.target.value)}
                                    placeholder="Écrivez votre message..."
                                    className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-4 py-3.5 text-[15px] focus:outline-none focus:ring-2 focus:ring-primary-500/50 focus:border-primary-500 focus:bg-white transition-all text-gray-800 placeholder:text-gray-400"
                                />
                                <button 
                                    type="submit"
                                    disabled={!message.trim()}
                                    className="p-3.5 bg-gradient-to-r from-terracotta-500 to-terracotta-600 text-white rounded-full hover:from-terracotta-400 hover:to-terracotta-500 disabled:opacity-50 disabled:from-gray-300 disabled:to-gray-400 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-[0_8px_20px_rgba(200,90,65,0.3)]"
                                >
                                    <Send className="h-5 w-5 ml-0.5" />
                                </button>
                            </form>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Floating Button */}
            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`relative flex items-center justify-center p-4 rounded-full shadow-[0_10px_30px_rgba(200,90,65,0.4)] transition-all duration-300 ${isOpen ? 'bg-primary-900 text-white hover:bg-primary-800' : 'bg-gradient-to-br from-terracotta-400 to-terracotta-600 text-white hover:shadow-[0_15px_35px_rgba(200,90,65,0.5)]'}`}
            >
                {isOpen ? <X className="h-7 w-7" /> : <MessageCircle className="h-8 w-8" />}
                
                {/* Ping Indicator */}
                {!isOpen && (
                    <span className="absolute top-0 right-0 flex h-3.5 w-3.5">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-red-500 border-2 border-terracotta-600"></span>
                    </span>
                )}
            </motion.button>
        </div>
    );
};

export default LiveChatWidget;
